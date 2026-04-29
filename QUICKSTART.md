# Quick Start

## Clone Repository

git clone <repo-url>

cd irontrack

---

## Backend Setup

cd server

npm install

---

## Configure Environment

Create .env

PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret

---

## Run Backend

npx nodemon server.js

Server:
http://localhost:5000

---

## Test APIs

Auth:
POST /api/auth/register
POST /api/auth/login

Workouts:
POST /api/workouts/add
GET /api/workouts

---

## Frontend

cd client

npm install

npm start