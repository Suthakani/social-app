# Mini Social Post App
React + MUI, Node + Express, MongoDB (two collections: users, posts).

Features: signup/login (JWT, bcrypt), text and/or image posts, public feed,
likes, comments, cursor pagination, responsive layout.

## Run locally
1. `cd backend && cp .env.example .env` (fill in values), then `npm install && npm start`
2. `cd frontend && cp .env.example .env`, then `npm install && npm run dev`

## Deploy
1. **Atlas**: create a free cluster and database user; allow network access from 0.0.0.0/0; copy the URI.
2. **Render** (Web Service): root `backend`, build `npm install`, start `npm start`.
   Set `MONGO_URI`, `JWT_SECRET` (long random string), `CLIENT_URL`.
3. **Vercel**: root `frontend`, set `VITE_API_URL` to the Render URL (no trailing slash).
4. Set Render's `CLIENT_URL` to the Vercel URL (no trailing slash) and redeploy.

Note: images (max 2 MB) are stored in the post document, so no file host is needed.
