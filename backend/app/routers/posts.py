"""
POSTS ROUTER
=============
API endpoints for listing and creating posts.
GET /posts - list all posts (with optional sort and category)
POST /posts - create a new post (anonymous)
GET /posts/{id} - get one post with comments and vote counts
"""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from ..database import get_db
from .. import crud, schemas

router = APIRouter(prefix="/posts", tags=["posts"])


@router.get("", response_model=list[schemas.PostWithStats])
def list_posts(
    sort_by: str = Query("recent", description="Sort: recent, most_supported, trending, controversial"),
    category: str | None = Query(None, description="Filter by category"),
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    db: Session = Depends(get_db),
):
    """
    GET /posts
    Returns all posts with vote counts and comment count.
    - sort_by: recent (newest first), most_supported (most yes votes), trending (recent + popular)
    - category: optional filter (Academic, Campus, Facilities, Other)
    """
    posts = crud.get_posts(db, sort_by=sort_by, category=category, skip=skip, limit=limit)
    result = []
    for post in posts:
        yes_count, no_count = crud.get_vote_counts(db, post.id)
        comment_count = crud.get_comment_count(db, post.id)
        result.append(
            schemas.PostWithStats(
                id=post.id,
                title=post.title,
                description=post.description,
                category=post.category,
                created_at=post.created_at,
                yes_count=yes_count,
                no_count=no_count,
                comment_count=comment_count,
            )
        )
    return result


@router.post("", response_model=schemas.PostResponse, status_code=201)
def create_post(post: schemas.PostCreate, db: Session = Depends(get_db)):
    """
    POST /posts
    Create a new post. No login - fully anonymous.
    Body: { "title": "...", "description": "...", "category": "Academic" }
    """
    return crud.create_post(db, post)


@router.get("/{post_id}", response_model=schemas.PostDetail)
def get_post(post_id: str, db: Session = Depends(get_db)):
    """
    GET /posts/{id}
    Get a single post with full details: vote counts and all comments.
    """
    post = crud.get_post(db, post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    yes_count, no_count = crud.get_vote_counts(db, post_id)
    comments = crud.get_comments(db, post_id)
    return schemas.PostDetail(
        id=post.id,
        title=post.title,
        description=post.description,
        category=post.category,
        created_at=post.created_at,
        yes_count=yes_count,
        no_count=no_count,
        comments=[schemas.CommentResponse.model_validate(c) for c in comments],
    )
