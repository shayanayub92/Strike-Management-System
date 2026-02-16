# Strike Management System

A full-stack, **anonymous**, **beginner-friendly** web app: post issues/proposals, vote yes/no, and comment—no login required.

## Features

- **Anonymous**: No accounts; post, vote, and comment without signing in
- **Feed**: Sort by Recent, Most Supported, Trending, or Controversial; filter by category
- **Voting**: Yes/No with live percentage bar and fun random banners
- **Comments**: Anonymous comment thread per post
- **UI**: Bright colors, vote bar animations, emoji reactions, night mode toggle
- **Categories**: Academic, Campus, Facilities, Other

## Tech Stack

- **Backend**: FastAPI, SQLite, SQLAlchemy, Pydantic
- **Frontend**: React 18, React Router 6, Tailwind CSS

## Quick Start

### 1. Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API runs at **http://localhost:8000**. Docs at http://localhost:8000/docs.

**If you get a Rust/Cargo error** (common with Python 3.14 on Windows), see **[backend/INSTALL.md](backend/INSTALL.md)** for a no-Rust, beginner-friendly fix (use wheel-only install or Python 3.12).

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

App runs at **http://localhost:3000**. It proxies API requests to the backend via `proxy` in `package.json`.

### 3. Use the app

- Open http://localhost:3000
- Create a post (anonymous)
- Vote and comment on posts
- Toggle night mode (moon/sun in header)

## Project Structure

```
backend/
  app/
    main.py       # FastAPI app, CORS, routers
    database.py   # SQLite connection
    models.py     # Post, Vote, Comment tables
    schemas.py    # Request/response shapes
    crud.py       # DB operations
    utils.py      # Rate limit, IP helper
    routers/
      posts.py    # GET/POST posts, GET post by id
      votes.py    # POST vote, GET results
      comments.py # POST comment
frontend/
  src/
    App.js        # Router and routes
    api/client.js # API functions
    components/   # Layout, PostCard, VoteBar, CommentList, CommentForm, EmojiReactions
    pages/        # Home, PostDetail, CreatePost
    hooks/        # useDarkMode
    utils/        # formatDate, banners
```

## API Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /posts | List posts (sort_by, category) |
| POST | /posts | Create post |
| GET | /posts/{id} | Post detail + comments + votes |
| POST | /posts/{id}/vote | Vote yes/no |
| GET | /posts/{id}/results | Vote percentages |
| POST | /posts/{id}/comment | Add comment |

All code is commented for learning. Have fun!
