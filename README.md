# Campus Workspace

A private notes app for verified university students. Built for CSE-2340 (Software Development I), MP5 and MP6. It extends my earlier React project (RoomFinder: Vite, React Router, Tailwind, shadcn/ui) with Firebase Authentication and Firestore.

**Stack:** React 18, Vite, React Router v6, Tailwind CSS v4, shadcn/ui, Firebase Auth, Cloud Firestore.

## Features
- Landing page with sign-in and registration links
- Email/password registration and login, restricted to `@ac.bd` (subdomains such as `iiuc.ac.bd` allowed)
- Email verification sent at registration; unverified users cannot enter the workspace
- Optional Google sign-in with the same domain and verified-email checks
- Auth state restored on refresh (no false sign-out)
- Protected `/dashboard` and `/notes`; unauthenticated users go to `/login`
- Dashboard with welcome message and notes overview
- My Notes: add, view, edit and delete your own notes (live updates)
- Active-page indicator, mobile menu, user email and sign-out in the navbar
- Not-found page

## Routes
| Path | Access |
|---|---|
| `/` | Public |
| `/login`, `/register` | Public |
| `/dashboard`, `/notes` | Verified `@ac.bd` users only |
| `*` | Public not-found page |

## Installation
```bash
npm install
cp .env.example .env   # then fill in your Firebase values
npm run dev
```

## Environment variables
Create `.env` from `.env.example` and fill in the values from Firebase console > Project settings > Your apps > Web app:
`VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`.

`.env` is git-ignored. Do not commit it or include it in the submitted ZIP. Passwords and tokens are never stored in Firestore or localStorage.

## Firebase configuration
1. Create a Firebase project and add a Web app.
2. Authentication > Sign-in method: enable **Email/Password** (and **Google** if you want it).
3. Authentication > Settings > Authorized domains: add your deployed domain.
4. Firestore Database: create a database in production mode.
5. Firestore > Rules: paste the contents of `firestore.rules` and **Publish**.

## Firestore data model
One collection, `notes`. Each document has `title` (string), `content` (string), `userId` (Auth UID string) and `createdAt` (Firestore Timestamp).

## Firestore security rules
See `firestore.rules`. They require a signed-in user, `email_verified == true`, an `@ac.bd` email, and `userId == request.auth.uid` for read, update and delete. Creates must set `userId` to the caller's UID and `createdAt` to the server time. Updates cannot change `userId` or `createdAt`. All other paths are denied.

The domain check is applied in the UI and again in the rules. Firebase Auth itself cannot reject non-`ac.bd` sign-ups without a blocking function, so the rules are what keep outsiders away from data.

## Deployment (Vercel)
1. Push to GitHub (without `.env`).
2. Import the repo in Vercel (framework preset: Vite).
3. Add the six `VITE_FIREBASE_*` variables in Project Settings > Environment Variables.
4. Deploy. `vercel.json` rewrites all paths to `index.html` so routes work on refresh. For Netlify, `public/_redirects` does the same.
5. Add the deployed domain to Firebase Authorized domains.

## Testing checklist (on the live site)
Register with a non-`ac.bd` email (blocked) > register with `@ac.bd` > receive verification email > try to open `/notes` before verifying (redirected) > verify > sign in > refresh on `/notes` (stay signed in) > add, edit and delete a note > sign out > open `/dashboard` (redirected to `/login`).
