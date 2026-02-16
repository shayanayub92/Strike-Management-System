"""
PYDANTIC SCHEMAS
================
Schemas define what data we ACCEPT (request bodies) and what we RETURN (responses).
They validate input and serialize output to JSON. FastAPI uses these automatically.
- Base: common fields
- Create: what we need to create something (e.g. title, description for a post)
- Response: what we send back to the client (includes id, created_at, etc.)
"""

from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field


# ----- POST SCHEMAS -----

class PostBase(BaseModel):
    """Fields that define a post (title, description, category)."""
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1)
    category: str = Field(..., min_length=1, max_length=50)


class PostCreate(PostBase):
    """Same as PostBase - used when creating a new post via POST /posts."""
    pass


class PostResponse(PostBase):
    """What we return when we send a post to the client (includes id and created_at)."""
    id: str
    created_at: datetime

    class Config:
        from_attributes = True  # Allow creating from ORM model (Post)


class PostWithStats(PostResponse):
    """Post plus vote counts and comment count - used in the feed."""
    yes_count: int = 0
    no_count: int = 0
    comment_count: int = 0


class PostDetail(PostResponse):
    """Full post detail including lists of votes summary and comments."""
    yes_count: int = 0
    no_count: int = 0
    comments: List["CommentResponse"] = []


# ----- VOTE SCHEMAS -----

class VoteCreate(BaseModel):
    """Body for POST /posts/{id}/vote - just vote_type: "yes" or "no"."""
    vote_type: str = Field(..., pattern="^(yes|no)$")


class VoteResults(BaseModel):
    """Response for GET /posts/{id}/results - percentages and counts."""
    post_id: str
    yes_count: int
    no_count: int
    total_votes: int
    yes_percentage: float
    no_percentage: float


# ----- COMMENT SCHEMAS -----

class CommentCreate(BaseModel):
    """Body for POST /posts/{id}/comment - just the comment content."""
    content: str = Field(..., min_length=1, max_length=2000)


class CommentResponse(BaseModel):
    """What we return for each comment (id, content, created_at)."""
    id: str
    post_id: str
    content: str
    created_at: datetime

    class Config:
        from_attributes = True


# Fix forward reference for PostDetail
PostDetail.model_rebuild()
