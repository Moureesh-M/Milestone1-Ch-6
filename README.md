# Dev Confessions

An anonymous confession app for developers to share their bugs, deadline stress, imposter syndrome, and vibe-coding sessions.

## Endpoints

- GET /api/v1/confessions
- POST /api/v1/confessions
- GET /api/v1/confessions/:id
- GET /api/v1/confessions/category/:cat
- DELETE /api/v1/confessions/:id

## Run with:
npm install && npm start

## Configuration
Copy `.env.example` to `.env` and update the values as needed.

## Port
The app reads `PORT` from `.env` and falls back to `3000`.
