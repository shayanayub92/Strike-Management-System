"""
COMMENTS ROUTER
===============
Endpoint for adding anonymous comments to a post.
POST /posts/{id}/comment - add a comment
"""

from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session

from ..database import get_db
from .. import crud, schemas
from ..utils import get_client_ip, check_rate_limit

router = APIRouter(prefix="/posts", tags=["comments"])


@router.post("/{post_id}/comment", response_model=schemas.CommentResponse, status_code=201)
def add_comment(
    post_id: str,
    body: schemas.CommentCreate,
    request: Request,
    db: Session = Depends(get_db),
):
    """
    POST /posts/{id}/comment
    Add an anonymous comment to a post. Rate limited by IP.
    """
    ip = get_client_ip(request)
    if not check_rate_limit(ip):
        raise HTTPException(status_code=429, detail="Too many requests. Please wait a moment.")

    post = crud.get_post(db, post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")

    comment = crud.create_comment(db, post_id, body.content)
    return schemas.CommentResponse.model_validate(comment)
