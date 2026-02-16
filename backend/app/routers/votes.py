"""
VOTES ROUTER
=============
Endpoints for voting on posts and getting vote results.
POST /posts/{id}/vote - submit a yes/no vote
GET /posts/{id}/results - get vote percentages and counts
"""

from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session

from ..database import get_db
from .. import crud, schemas
from ..utils import get_client_ip, check_rate_limit

router = APIRouter(prefix="/posts", tags=["votes"])


@router.post("/{post_id}/vote", response_model=schemas.VoteResults)
def vote_on_post(
    post_id: str,
    body: schemas.VoteCreate,
    request: Request,
    db: Session = Depends(get_db),
):
    """
    POST /posts/{id}/vote
    Vote yes or no on a post. One vote per IP per post (re-voting updates your vote).
    Optional rate limit by IP to reduce spam.
    """
    ip = get_client_ip(request)
    if not check_rate_limit(ip):
        raise HTTPException(status_code=429, detail="Too many requests. Please wait a moment.")

    post = crud.get_post(db, post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")

    crud.create_or_update_vote(db, post_id, body.vote_type, ip)
    yes_count, no_count = crud.get_vote_counts(db, post_id)
    total = yes_count + no_count
    yes_pct = (yes_count / total * 100) if total else 0.0
    no_pct = (no_count / total * 100) if total else 0.0
    return schemas.VoteResults(
        post_id=post_id,
        yes_count=yes_count,
        no_count=no_count,
        total_votes=total,
        yes_percentage=round(yes_pct, 1),
        no_percentage=round(no_pct, 1),
    )


@router.get("/{post_id}/results", response_model=schemas.VoteResults)
def get_vote_results(post_id: str, db: Session = Depends(get_db)):
    """
    GET /posts/{id}/results
    Get current vote counts and percentages (for live updates on the frontend).
    """
    post = crud.get_post(db, post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    yes_count, no_count = crud.get_vote_counts(db, post_id)
    total = yes_count + no_count
    yes_pct = (yes_count / total * 100) if total else 0.0
    no_pct = (no_count / total * 100) if total else 0.0
    return schemas.VoteResults(
        post_id=post_id,
        yes_count=yes_count,
        no_count=no_count,
        total_votes=total,
        yes_percentage=round(yes_pct, 1),
        no_percentage=round(no_pct, 1),
    )
