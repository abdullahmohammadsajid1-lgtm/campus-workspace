# Campus Workspace

**Private notes for verified university students.**
A React single page application with Firebase Authentication and Cloud Firestore, built for **CSE-2340 Software Development I**, Mini Project 5 and 6 (MP5 and MP6), International Islamic University Chittagong.

| | |
|---|---|
| **Student** | Abdullah Mohammad Sajid |
| **Student ID** | C253149 |
| **Course** | Software Development I (CSE-2340) |
| **Department** | Computer Science and Engineering, International Islamic University Chittagong |
| **Live application** | https://campus-workspace-omega.vercel.app/ |
| **GitHub repository** | https://github.com/abdullahmohammadsajid1-lgtm/campus-workspace |

---

## 1. Project description

Campus Workspace is a lightweight online workspace where students sign in with their institutional email address (`@ac.bd`) and keep personal notes. It extends my earlier React project (RoomFinder), reusing its Vite, React Router, Tailwind CSS and shadcn/ui foundation, and adds a landing page, institutional authentication, a protected dashboard and a Firestore-backed notes manager.

- **MP5** delivers the React SPA: routing, layout, reusable components, shadcn/ui, responsive design and deployment.
- **MP6** connects the SPA to Firebase: email/password authentication, email verification, protected routes, Firestore notes with per-user access, security rules and environment-variable safety.

## 2. Features

**Interface (MP5)**
- Landing page introducing the workspace, with sign-in and registration links
- Login and registration pages with inline validation and clear feedback messages
- Private dashboard with a welcome message and an overview of the user's notes
- My Notes page to add, view, edit and delete notes
- Shared layout and navbar with active-page highlighting, the signed-in user's email and a sign-out button
- Responsive layout with a mobile menu
- Not-found page for unknown routes

**Authentication and access control (MP6)**
- Email/password registration and login restricted to `@ac.bd` addresses (subdomains such as `student@iiuc.ac.bd` are accepted)
- Verification email sent at registration; unverified users cannot enter the workspace
- Unverified users see a verification screen with "Resend verification email" and "I have verified my email" actions
- Optional Google sign-in applying the same domain and verified-email checks
- Auth state is restored on refresh using `onAuthStateChanged` with a loading state, so a valid user is not signed out
- `/dashboard` and `/notes` are available only to authenticated, verified `@ac.bd` users; everyone else is redirected to `/login`
- Working sign-out that blocks private pages afterwards

**Notes (MP6)**
- Create, list (live updates), edit and delete notes
- Each user can only read and modify their own notes
- Delete confirmation and success/error alerts

## 3. Technology stack

| Area | Technology |
|---|---|
| Build tool | Vite |
| UI library | React 18 |
| Routing | React Router v6 |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui (Button, Card, Input, Label, Textarea, Badge, Alert) |
| Icons | lucide-react |
| Authentication | Firebase Authentication |
| Database | Cloud Firestore |
| Hosting | Vercel |

## 4. Routes

| Path | Access | Purpose |
|---|---|---|
| `/` | Public | Landing page |
| `/login` | Public | Institutional user login |
| `/register` | Public | New user registration |
| `/dashboard` | Protected | Personal workspace overview |
| `/notes` | Protected | Personal notes management |
| `*` | Public | Not-found fallback |

Protected means signed in, email verified and an `@ac.bd` address.

## 5. Project structure

```
campus-workspace/
├── public/
│   └── _redirects            # SPA fallback for Netlify
├── src/
│   ├── components/
│   │   ├── ui/               # shadcn/ui components
│   │   ├── Layout.jsx        # shared page layout
│   │   ├── Navbar.jsx        # navigation, active page, user email, sign-out
│   │   ├── PageHeading.jsx
│   │   ├── SummaryCard.jsx
│   │   ├── NoteForm.jsx      # add and edit form
│   │   ├── NoteItem.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── VerifyNotice.jsx
│   │   └── FormField.jsx
│   ├── context/AuthContext.jsx   # auth state, register, login, logout
│   ├── hooks/useNotes.js         # live Firestore query for the user's notes
│   ├── lib/
│   │   ├── firebase.js           # Firebase initialisation from env variables
│   │   ├── notesApi.js           # create, update, delete note
│   │   ├── validators.js         # @ac.bd and form validation
│   │   ├── authErrors.js         # friendly Firebase error messages
│   │   └── utils.js
│   ├── pages/                    # Home, Login, Register, Dashboard, Notes, NotFound
│   ├── App.jsx                   # route table
│   ├── main.jsx
│   └── index.css
├── .env.example                  # placeholder Firebase config
├── firestore.rules               # Firestore security rules
├── vercel.json                   # SPA rewrite for Vercel
└── package.json
```

## 6. Installation

Requirements: Node.js 18 or newer and npm.

```bash
git clone https://github.com/abdullahmohammadsajid1-lgtm/campus-workspace.git
cd campus-workspace
npm install
cp .env.example .env     # Windows Command Prompt: copy .env.example .env
```

Fill in `.env` (see the next section), then start the dev server:

```bash
npm run dev
```

Open the printed address, usually http://localhost:5173. To create a production build, run `npm run build`.

## 7. Environment variables

The Firebase web configuration is stored in environment variables, not in the source code. `.env.example` contains placeholders only:

```
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=000000000000
VITE_FIREBASE_APP_ID=1:000000000000:web:0000000000000000000000
```

1. Copy `.env.example` to `.env`.
2. In the Firebase console open **Project settings > General > Your apps > Web app** and copy each `firebaseConfig` value to the matching variable, without quotes.
3. Restart the dev server after changing `.env`.

The real `.env` file is listed in `.gitignore` and is not committed to GitHub or included in the submitted ZIP. Passwords and authentication tokens are never stored in Firestore or localStorage.

## 8. Firebase configuration

1. Create a Firebase project at https://console.firebase.google.com and register a **Web app**.
2. **Authentication > Sign-in method:** enable **Email/Password**. Enable **Google** as well if using Google sign-in.
3. **Authentication > Settings > Authorized domains:** add the deployed domain (`campus-workspace-omega.vercel.app`). `localhost` is already authorized.
4. **Firestore Database:** create a database in production mode.
5. **Firestore Database > Rules:** paste the contents of `firestore.rules` (section 10) and click **Publish**.

### Firestore data model

Exactly one collection is used: `notes`.

| Field | Type | Value |
|---|---|---|
| `title` | String | Note title (1 to 100 characters) |
| `content` | String | Note body (1 to 5000 characters) |
| `userId` | String | Firebase Authentication UID of the owner |
| `createdAt` | Timestamp | Server timestamp set on creation |

The notes list queries `where("userId", "==", uid)` and sorts in the browser, so no composite index is required.

## 9. Institutional email and verification rules

- The accepted domain is `ac.bd`, including subdomains (pattern `^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$`, case-insensitive).
- Domain validation is applied in the interface (registration, login and Google sign-in) and reinforced by the Firestore Security Rules.
- Email verification is compulsory. A user who has not verified is held on a verification screen and is redirected away from `/dashboard` and `/notes`.
- After verification, the app reloads the user and refreshes the ID token so Firestore sees `email_verified = true`.

Note: Firebase Authentication on its own cannot reject sign-ups from other domains without a blocking function, so the interface blocks them and the Firestore rules ensure that non-institutional or unverified accounts can never read or write any data.

## 10. Firestore security rules

Published rules (`firestore.rules`):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Signed in, email verified, and an ac.bd address (subdomains allowed)
    function isVerifiedInstitutional() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.lower().matches('.*@([a-z0-9-]+\\.)*ac\\.bd');
    }

    function isOwner() {
      return resource.data.userId == request.auth.uid;
    }

    function validNote(d) {
      return d.keys().hasOnly(['title', 'content', 'userId', 'createdAt'])
        && d.title is string && d.title.size() > 0 && d.title.size() <= 100
        && d.content is string && d.content.size() > 0 && d.content.size() <= 5000
        && d.userId == request.auth.uid
        && d.createdAt is timestamp;
    }

    match /notes/{noteId} {
      allow read: if isVerifiedInstitutional() && isOwner();
      allow create: if isVerifiedInstitutional()
        && validNote(request.resource.data)
        && request.resource.data.createdAt == request.time;
      allow update: if isVerifiedInstitutional() && isOwner()
        && validNote(request.resource.data)
        && request.resource.data.createdAt == resource.data.createdAt;
      allow delete: if isVerifiedInstitutional() && isOwner();
    }

    // Everything else is closed.
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

What the rules enforce:

- **Authentication:** every operation requires a signed-in user.
- **Verified email:** `email_verified` must be `true`.
- **Domain:** the email must end in `@ac.bd` (or a subdomain).
- **Ownership:** read, update and delete are allowed only when `userId` equals the caller's UID.
- **Create:** `userId` must be the caller's UID and `createdAt` must be the server time.
- **Update:** `userId` and `createdAt` cannot be changed.
- **Data shape:** only the four required fields are allowed, with type and length checks.
- **Default deny:** all other paths are closed. There are no public read or write rules.

## 11. Deployment (Vercel)

1. Push the project to GitHub. Check with `git status` that `.env` is not included.
2. In Vercel choose **Add New > Project** and import the repository (framework preset: **Vite**).
3. Under **Environment Variables** add the six `VITE_FIREBASE_*` variables with the values from the Firebase console.
4. Click **Deploy**. Redeploy after any later change to environment variables.
5. Add the deployed domain to **Firebase > Authentication > Settings > Authorized domains**.

`vercel.json` rewrites every path to `index.html`, so routes such as `/notes` work on direct visits and page refresh. `public/_redirects` provides the same fallback for Netlify.

Live site: https://campus-workspace-omega.vercel.app/

## 12. Testing on the deployed application

Tested at https://campus-workspace-omega.vercel.app/ (record the result of each check and the date):

| # | Test | Expected result | Result |
|---|---|---|---|
| 1 | Register with a non-`ac.bd` email | Blocked with an error message | ☐ |
| 2 | Register with an `@ac.bd` email | Account created, verification email sent, verify screen shown | ☐ |
| 3 | Open `/notes` before verifying | Redirected to `/login` | ☐ |
| 4 | Click the email link, then "I have verified my email" | Enters the workspace | ☐ |
| 5 | Sign in again with the verified account | Opens the dashboard | ☐ |
| 6 | Refresh the browser on `/notes` | Stays signed in on the same page | ☐ |
| 7 | Add a note | Appears in the list and on the dashboard | ☐ |
| 8 | Edit the note | Changes are saved | ☐ |
| 9 | Delete the note | Note is removed after confirmation | ☐ |
| 10 | Sign out, then open `/dashboard` | Redirected to `/login` | ☐ |
| 11 | Open an unknown path such as `/abc` | Not-found page | ☐ |
| 12 | Refresh on `/notes` on the live site | No 404 error | ☐ |
| 13 | Sign in as a second user | Cannot see the first user's notes | ☐ |

## 13. Submission contents

- GitHub repository: https://github.com/abdullahmohammadsajid1-lgtm/campus-workspace
- Live application: https://campus-workspace-omega.vercel.app/
- ZIP file of the source code (without `node_modules` and the real `.env`)
- `README.md` (this file)
- `AI_DEVELOPMENT_LOG.md`: task understanding, AI assistance used, implementation decisions, testing performed, one error investigated and fixed, and personal reflection

## 14. AI assistance statement

AI tools were used during development. I have reviewed the submitted code and am responsible for understanding and explaining it. Details are in `AI_DEVELOPMENT_LOG.md`.

---

Abdullah Mohammad Sajid (C253149) · CSE-2340 · International Islamic University Chittagong
