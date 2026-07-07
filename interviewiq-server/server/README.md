# InterviewIQ — Backend (Express + MongoDB + Gemini)

REST API powering the AI Interview Training platform. Verifies Firebase ID
tokens, talks to Google Gemini for question generation/evaluation, and
persists interviews/results to MongoDB.

## 1. Install

```bash
cd server
npm install
```

## 2. Configure environment variables

```bash
cp .env.example .env
```

Fill in `.env`:

| Variable | Where to get it |
|---|---|
| `MONGO_URI` | [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) → Database → Connect → Drivers |
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/apikey) |
| `FIREBASE_PROJECT_ID` / `FIREBASE_CLIENT_EMAIL` / `FIREBASE_PRIVATE_KEY` | Firebase Console → Project Settings → Service Accounts → Generate new private key (downloads a JSON file — copy the matching fields) |
| `CLIENT_URL` | The URL your React app runs on (default `http://localhost:5173`) |

**Important:** keep the `\n` characters literal inside `FIREBASE_PRIVATE_KEY` in `.env` — the code converts them back to real newlines at runtime.

## 3. Run

```bash
npm run dev     # nodemon, auto-restarts on changes
# or
npm start
```

The API starts on `http://localhost:5000` (or your `PORT`). Check
`GET /api/health` to confirm it's up.

## Folder structure

```
server/
  config/          # DB + Firebase Admin initialization
  models/          # Mongoose schemas (User, Interview, Result)
  middleware/      # Auth guard + centralized error handler
  controllers/      # Route logic
  routes/          # Express routers
  services/        # Gemini AI integration
  utils/           # Small shared helpers
  server.js        # App entry point
```

## API overview

**Auth** (`/api/auth`) — all require `Authorization: Bearer <Firebase ID token>`
- `POST /register` — create the Mongo profile for a newly signed-up Firebase user
- `POST /login` — fetch/sync the Mongo profile, update streak
- `POST /logout` — stateless no-op
- `GET /me` — current profile

**Interview** (`/api/interview`) — all require auth + a registered profile
- `GET /categories`
- `POST /start` — `{ category, difficulty, questionCount? }`
- `POST /generateQuestions` — `{ interviewId, count? }`
- `POST /explain` — `{ interviewId, questionId }`
- `POST /submitAnswer` — `{ interviewId, questionId, answer }`
- `POST /nextQuestion` — `{ interviewId }`
- `GET /results/:interviewId`
- `GET /history`
- `GET /leaderboard`
- `GET /:interviewId` — fetch a single session (used to resume)

## Notes

- Authentication itself is handled entirely by **Firebase** on the client;
  this backend only *verifies* the ID token via `firebase-admin` and keeps a
  mirrored `User` profile in MongoDB for app-specific data (XP, history, etc).
- Gemini responses are requested strictly as JSON (`responseMimeType:
  "application/json"`) and parsed defensively in `services/geminiService.js`.
