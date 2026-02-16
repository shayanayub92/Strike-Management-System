"""
DATABASE MODELS
===============
Models define the structure of our database tables.
Each class = one table. Each attribute = one column.
We use UUID for ids so they're unique and hard to guess (good for anonymous systems).
"""

import uuid
from datetime import datetime
from enum import Enum
from sqlalchemy import Column, String, Text, DateTime, ForeignKey
from sqlalchemy.dialects.sqlite import CHAR
from sqlalchemy.orm import relationship

from .database import Base


# Python enum for vote type - only "yes" or "no" allowed
class VoteType(str, Enum):
    YES = "yes"
    NO = "no"


# Categories for posts - helps users filter and browse
class Category(str, Enum):
    ACADEMIC = "Academic"
    CAMPUS = "Campus"
    FACILITIES = "Facilities"
    OTHER = "Other"


class Post(Base):
    """
    POST TABLE
    Stores each anonymous issue/proposal submitted by users.
    - id: Unique identifier (UUID = long random string, e.g. 'a1b2c3d4-...')
    - title: Short headline for the post
    - description: Full text of the issue/proposal
    - category: One of Academic, Campus, Facilities, Other
    - created_at: When the post was submitted (for sorting by "Recent")
    """
    __tablename__ = "posts"

    id = Column(CHAR(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    category = Column(String(50), nullable=False)  # We store as string; frontend sends category name
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships: SQLAlchemy lets us access related Vote and Comment rows easily
    votes = relationship("Vote", back_populates="post", cascade="all, delete-orphan")
    comments = relationship("Comment", back_populates="post", cascade="all, delete-orphan")


class Vote(Base):
    """
    VOTE TABLE
    One row per vote (yes or no) on a post.
    We optionally store ip_address for rate-limiting (prevent one person voting 1000 times).
    In a real app you might also store a hash instead of raw IP for privacy.
    """
    __tablename__ = "votes"

    id = Column(CHAR(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    post_id = Column(CHAR(36), ForeignKey("posts.id", ondelete="CASCADE"), nullable=False)
    vote_type = Column(String(10), nullable=False)  # "yes" or "no"
    ip_address = Column(String(45), nullable=True)  # Optional: for rate limiting (IPv6 can be 45 chars)
    created_at = Column(DateTime, default=datetime.utcnow)

    post = relationship("Post", back_populates="votes")


class Comment(Base):
    """
    COMMENT TABLE
    Anonymous comments on a post. No username - fully anonymous.
    """
    __tablename__ = "comments"

    id = Column(CHAR(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    post_id = Column(CHAR(36), ForeignKey("posts.id", ondelete="CASCADE"), nullable=False)
    content = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    post = relationship("Post", back_populates="comments")
