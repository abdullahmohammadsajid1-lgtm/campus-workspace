# AI-Assisted Development Log: Campus Workspace (MP5 and MP6)

> Fill in the parts marked TODO yourself. The testing and error sections must describe what you actually did.

## 1. Task understanding
Extend my RoomFinder React project into Campus Workspace: a React SPA (MP5) with routes `/`, `/login`, `/register`, `/dashboard`, `/notes` and a fallback, then add Firebase Auth restricted to verified `@ac.bd` emails and a single Firestore `notes` collection with per-user access (MP6).

## 2. AI assistance used
- Claude generated the first version of the converted project (routing, layout, auth context, notes CRUD, security rules, README).
- TODO: list anything else you used AI for (debugging, rules help, wording).

## 3. Implementation decisions
- Kept the RoomFinder setup (Vite, Tailwind v4, shadcn/ui, Layout, Navbar, SPA rewrite config) and replaced the room pages.
- `AuthContext` uses `onAuthStateChanged` with a `loading` flag so a refresh does not sign the user out.
- `ProtectedRoute` allows only signed-in, verified `@ac.bd` users.
- Notes are fetched with `where("userId", "==", uid)` and sorted in the browser, so no composite index is needed.
- Rules validate the field set, ownership, verified email and domain; `createdAt` must be the server time.

## 4. Testing performed
TODO: record the results of the checklist in the README on the deployed site (registration, verification, login, refresh, note CRUD, sign-out), with dates and any failures.

## 5. One error investigated and fixed
TODO: describe one real problem you hit (for example a rules `permission-denied`, an unauthorized-domain error, or a blank page on refresh), how you found the cause, and the fix.

## 6. Personal reflection
TODO: what you learned, what you would change, and which parts you can now explain without AI help.
