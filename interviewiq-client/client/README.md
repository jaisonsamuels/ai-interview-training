# InterviewIQ — Frontend (React + Vite + Tailwind + Firebase)

The client for the AI Interview Training platform: dark-themed, animated
with Framer Motion, and talks to the Express backend for all AI/interview
logic.

## 1. Install

```bash
cd client
npm install
```

## 2. Configure environment variables

```bash
cp .env.example .env
```

Fill in `.env`:

| Variable | Where to get it |
|---|---|
| `VITE_API_BASE_URL` | Your backend URL + `/api` (default `http://localhost:5000/api`) |
| `VITE_FIREBASE_*` | Firebase Console → Project Settings → General → Your apps → Web app config |

Make sure **Email/Password** and **Google** sign-in providers are both
enabled in Firebase Console → Authentication → Sign-in method.

## 3. Run

```bash
npm run dev
```

Opens on `http://localhost:5173`. The backend must be running for login,
categories, and interviews to work.

## Folder structure

```
client/
  src/
    assets/          # Static images/icons
    components/
      layout/        # Navbar, Sidebar, Footer, page layouts
      common/         # Loader, ProgressBar, Timer, VoiceButton, TypingText...
      home/           # Hero, Features, About, CTA
      dashboard/      # StatsCard, AchievementCard, LeaderboardCard
      interview/      # CategoryCard, QuestionCard, AnswerEditor, FeedbackCard...
    pages/            # One component per route
    services/         # axios instance + API wrappers
    hooks/            # useAuth, useSpeech
    context/          # AuthContext, ThemeContext
    utils/            # xp helpers, PDF export
    routes/           # ProtectedRoute guard
    firebase.js        # Firebase client init
```

## Key implementation notes

- **Auth token flow:** `services/api.js` attaches the current Firebase ID
  token to every request via an axios interceptor — no manual header
  wiring needed in components.
- **Voice:** `hooks/useSpeech.js` wraps the browser's native
  `SpeechRecognition` / `speechSynthesis` APIs. It degrades gracefully
  (`isSupported: false`) on unsupported browsers (e.g. Firefox for
  recognition).
- **Theme:** dark mode is the default and the palette lives in
  `tailwind.config.js`; toggling is handled by `ThemeContext`.
- **PDF report:** generated client-side with `jspdf` in
  `utils/generateReportPdf.js` — no backend round-trip needed.

## Build for production

```bash
npm run build
```

Outputs static files to `dist/`, deployable to Vercel, Netlify, Firebase
Hosting, etc. Remember to set the same environment variables in your
hosting provider's dashboard.
