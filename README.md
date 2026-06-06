# SyncUp — Realtime Coaching Feed

Node.js + Next.js assessment project.

## Stack
- **Backend**: Node.js, Express, Socket.IO, PostgreSQL, Redis
- **Frontend**: Next.js (App Router), socket.io-client

## Features
- `GET /api/feed` — fetch all feeds (Redis cached, 60s TTL)
- `POST /api/feed` — create a feed (invalidates cache, emits socket event)
- Realtime updates on Home page via WebSocket
- Duplicate socket event prevention
- Reconnect handling (5 attempts)
- Loading and error states on both pages

---

## Setup

### 1. PostgreSQL
Create the database (table is auto-created on server start):
```sql
CREATE DATABASE syncup;
```

### 2. Redis
Option A — Local: install Redis and run `redis-server`  
Option B — Free cloud: create account at https://upstash.com → copy the Redis URL

### 3. Backend
```bash
cd backend
npm install
# Edit .env with your DB credentials and REDIS_URL
npm run dev
```

### 4. Frontend
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000 (Home) and http://localhost:3000/admin (Admin)

---

## How Realtime Works
1. Admin posts a feed → `POST /api/feed`
2. Backend saves to PostgreSQL, deletes Redis cache, emits `new_feed` via Socket.IO
3. Home page listens on `new_feed` and prepends the feed to the list instantly — no refresh needed
