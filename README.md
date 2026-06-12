# QuickPoll React Version

## Tech Stack
### Frontend
- React
- Vite

### Backend
- Node.js
- Express.js
- PostgreSQL

## Features
- Create polls
- Vote on polls
- Live polling refresh every 3 seconds
- Close polls
- REST API backend

---

## Setup

### PostgreSQL
Create database:
```sql
CREATE DATABASE quickpoll;
```

---

## Backend Setup
```bash
cd backend
npm install
npm run init-db
npm start
```

Backend runs on:
http://localhost:3000

---

## Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:
http://localhost:5173