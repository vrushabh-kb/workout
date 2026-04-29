# IronTrack - MERN Fitness Platform

## Overview
IronTrack is a full-stack workout tracking and fitness analytics platform built using MERN stack.

## Features
- User Authentication (JWT)
- Workout Logging
- Progressive Overload Suggestions
- Exercise Library
- Progress Analytics
- Global Leaderboard
- Custom Workout Builder

## Tech Stack
Frontend
- HTML/CSS/JavaScript
- React (planned integration)

Backend
- Node.js
- Express.js

Database
- MongoDB Atlas

Authentication
- JWT
- bcrypt

## API Routes

### Auth
POST /api/auth/register  
POST /api/auth/login

### Workouts
POST /api/workouts/add  
GET /api/workouts  
GET /api/workouts/overload/:weight

### Analytics
GET /api/analytics

### Leaderboard
GET /api/leaderboard

## Run Project
See QUICKSTART.md

## Team
- Vrushabh KB
- Ullas M
- Haricharan Reddy