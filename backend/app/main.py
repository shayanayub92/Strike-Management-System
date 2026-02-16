"""
STRIKE MANAGEMENT SYSTEM - FASTAPI BACKEND
==========================================
Main application entry point. We create the FastAPI app, include routers,
and create database tables on startup.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine, Base, get_db
from . import models  # noqa: F401 - import so tables are registered with Base
from .routers import posts, votes, comments

# Create all tables in the database (posts, votes, comments)
# Safe to call multiple times - only creates if they don't exist
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Strike Management System API",
    description="Anonymous posts, votes, and comments. No login required.",
    version="1.0.0",
)

# CORS: allow our React frontend (running on another port) to call this API
# Without this, the browser would block requests from localhost:3000 to localhost:8000
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount routers - each router adds its routes under the given prefix
app.include_router(posts.router)
app.include_router(votes.router)
app.include_router(comments.router)


@app.get("/")
def root():
    """Simple health check / welcome endpoint."""
    return {"message": "Strike Management System API", "docs": "/docs"}


@app.get("/health")
def health():
    """Health check for deployment."""
    return {"status": "ok"}
