"""
CRUD OPERATIONS
================
CRUD = Create, Read, Update, Delete. These functions talk to the database.
We keep all database logic here so our API routes stay clean and easy to read.
"""

from datetime import datetime, timedelta
from typing import List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import func, desc

from . import models, schemas


# ----- POST CRUD -----

def create_post(db: Session, post: schemas.PostCreate) -> models.Post:
    """Insert a new post into the database and return it."""
    db_post = models.Post(
        title=post.title,
        description=post.description,
        category=post.category,
    )
    db.add(db_post)
    db.commit()
    db.refresh(db_post)
    return db_post


def get_post(db: Session, post_id: str) -> Optional[models.Post]:
    """Get a single post by id, or None if not found."""
    return db.query(models.Post).filter(models.Post.id == post_id).first()


def get_posts(
    db: Session,
    sort_by: str = "recent",
    category: Optional[str] = None,
    skip: int = 0,
    limit: int = 50,
) -> List[models.Post]:
    """
    Get list of posts with optional sorting and category filter.
    sort_by: "recent" | "most_supported" | "trending"
    - recent: newest first
    - most_supported: highest yes_count first
    - trending: mix of recent + vote velocity (simplified: recent with more votes)
    """
    query = db.query(models.Post)

    if category:
        query = query.filter(models.Post.category == category)

    if sort_by == "recent":
        query = query.order_by(desc(models.Post.created_at))
    elif sort_by == "most_supported":
        # Subquery to count yes votes per post, then order by that count
        yes_counts = (
            db.query(models.Vote.post_id, func.count(models.Vote.id).label("yes_count"))
            .filter(models.Vote.vote_type == "yes")
            .group_by(models.Vote.post_id)
            .subquery()
        )
        query = query.outerjoin(yes_counts, models.Post.id == yes_counts.c.post_id)
        query = query.order_by(desc(yes_counts.c.yes_count), desc(models.Post.created_at))
    elif sort_by == "trending":
        # Trending = recent posts with high total votes (simplified)
        vote_counts = (
            db.query(models.Vote.post_id, func.count(models.Vote.id).label("total"))
            .group_by(models.Vote.post_id)
            .subquery()
        )
        query = query.outerjoin(vote_counts, models.Post.id == vote_counts.c.post_id)
        query = query.order_by(
            desc(func.coalesce(vote_counts.c.total, 0)),
            desc(models.Post.created_at),
        )
    elif sort_by == "controversial":
        # Most controversial: yes ≈ no (minimize difference between yes and no counts)
        yes_counts = (
            db.query(models.Vote.post_id, func.count(models.Vote.id).label("yes_count"))
            .filter(models.Vote.vote_type == "yes")
            .group_by(models.Vote.post_id)
            .subquery()
        )
        no_counts = (
            db.query(models.Vote.post_id, func.count(models.Vote.id).label("no_count"))
            .filter(models.Vote.vote_type == "no")
            .group_by(models.Vote.post_id)
            .subquery()
        )
        query = query.outerjoin(yes_counts, models.Post.id == yes_counts.c.post_id)
        query = query.outerjoin(no_counts, models.Post.id == no_counts.c.post_id)
        # Controversial = small absolute difference; we order by ascending difference
        diff = func.abs(func.coalesce(yes_counts.c.yes_count, 0) - func.coalesce(no_counts.c.no_count, 0))
        query = query.order_by(diff, desc(models.Post.created_at))

    return query.offset(skip).limit(limit).all()


def get_vote_counts(db: Session, post_id: str) -> tuple[int, int]:
    """Return (yes_count, no_count) for a post."""
    yes_count = db.query(func.count(models.Vote.id)).filter(
        models.Vote.post_id == post_id, models.Vote.vote_type == "yes"
    ).scalar() or 0
    no_count = db.query(func.count(models.Vote.id)).filter(
        models.Vote.post_id == post_id, models.Vote.vote_type == "no"
    ).scalar() or 0
    return yes_count, no_count


def get_comment_count(db: Session, post_id: str) -> int:
    """Return number of comments for a post."""
    return db.query(func.count(models.Comment.id)).filter(
        models.Comment.post_id == post_id
    ).scalar() or 0


# ----- VOTE CRUD -----

def get_existing_vote(db: Session, post_id: str, ip_address: Optional[str]) -> Optional[models.Vote]:
    """Check if this IP already voted on this post (one vote per IP per post)."""
    if not ip_address:
        return None
    return (
        db.query(models.Vote)
        .filter(
            models.Vote.post_id == post_id,
            models.Vote.ip_address == ip_address,
        )
        .first()
    )


def create_or_update_vote(
    db: Session, post_id: str, vote_type: str, ip_address: Optional[str]
) -> models.Vote:
    """
    Add a new vote or update existing vote from same IP.
    One vote per IP per post - if they vote again, we update their vote.
    """
    existing = get_existing_vote(db, post_id, ip_address)
    if existing:
        existing.vote_type = vote_type
        db.commit()
        db.refresh(existing)
        return existing
    vote = models.Vote(
        post_id=post_id,
        vote_type=vote_type,
        ip_address=ip_address,
    )
    db.add(vote)
    db.commit()
    db.refresh(vote)
    return vote


# ----- COMMENT CRUD -----

def create_comment(db: Session, post_id: str, content: str) -> models.Comment:
    """Insert a new comment and return it."""
    comment = models.Comment(post_id=post_id, content=content)
    db.add(comment)
    db.commit()
    db.refresh(comment)
    return comment


def get_comments(db: Session, post_id: str) -> List[models.Comment]:
    """Get all comments for a post, newest first."""
    return (
        db.query(models.Comment)
        .filter(models.Comment.post_id == post_id)
        .order_by(desc(models.Comment.created_at))
        .all()
    )
