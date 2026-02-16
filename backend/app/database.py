"""
DATABASE CONFIGURATION
======================
This file sets up our SQLite database connection using SQLAlchemy.
SQLite is a file-based database - no server needed, perfect for learning!
We use 'create_engine' to connect and 'sessionmaker' to create database sessions.
"""

from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# SQLite database file path - data persists in this file
# "check_same_thread=False" allows multiple threads to use the same connection (needed for FastAPI)
SQLALCHEMY_DATABASE_URL = "sqlite:///./strike_management.db"

# create_engine: connects to the database and manages connections
engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False}  # SQLite-specific: allow multi-thread access
)

# SessionLocal: factory for creating new database sessions
# Each request gets its own session, then we close it when done
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base: all our model classes (Post, Vote, Comment) will inherit from this
# This lets SQLAlchemy know how to create tables and map Python objects to database rows
Base = declarative_base()


def get_db():
    """
    Dependency that provides a database session for each API request.
    FastAPI will call this function when an endpoint needs database access.
    The 'yield' ensures we close the session after the request completes (even if there's an error).
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
