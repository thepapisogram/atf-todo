# Trailblazers To-Do

A simple to-do list web app with user accounts, built by Team Trailblazers for the ATF AI Challenge Team warmup.

**Live app:** https://trailblazers-atf-todo.vercel.app

**Test account:** will be sent to the ATF team privately.

## What we built

- Sign up with name, email and password; log in and log out
- Sessions last 7 days and survive page refreshes
- Signed-out visitors are sent to the login page and never see list data
- Clear errors for a wrong password, an email already in use, and empty fields
- Create, rename and delete lists (deleting asks for confirmation first)
- Add, edit, tick off, untick and delete items
- Done items are struck through and sorted below open ones
- Every list shows how many items are still open
- A progress bar on each list and a separate Done section
- Short animations that switch off when the device asks for reduced motion
- Works on phones and desktop browsers

## Stack and hosting

| Part | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Components, Server Actions), TypeScript in strict mode |
| Styling | Tailwind CSS 4 |
| Accounts | [Better Auth](https://www.better-auth.com) with email and password, sessions stored in MongoDB |
| Database | MongoDB Atlas through the official `mongodb` driver |
| Validation | Zod |
| Hosting | Vercel, with MongoDB Atlas (free M0 cluster) |

## How data is kept private

- Passwords are hashed by Better Auth and never stored or logged in plain text.
- Every read and write in `src/lib/todos.ts` filters by the signed-in user's id, so a guessed list or item id from another account behaves like a missing one.
- Every page and server action checks the session on the server (`src/lib/session.ts`). `src/proxy.ts` only does a fast first redirect for signed-out visitors.
- Ids and text are validated with Zod before any query.
- Secrets live only in environment variables; `.env.example` lists them with placeholder values.

## Run it locally

Requirements: Node.js 22 or later, and a MongoDB connection string (a free Atlas cluster works, or a local MongoDB 7+).

```bash
git clone https://github.com/thepapisogram/atf-todo.git
cd atf-todo
npm install
cp .env.example .env.local   # then fill in MONGODB_URI and BETTER_AUTH_SECRET
npm run dev
```

Open http://localhost:3000, create an account, and add a list.

Other scripts:

```bash
npm run lint    # ESLint
npm run build   # production build
npm start       # run the production build
```

## Project structure

```
src/
  app/
    actions.ts            server actions for lists and items
    api/auth/[...all]/    Better Auth's route handler
    lists/                lists dashboard and single list pages
    login/, signup/       account pages
  components/             UI pieces (forms, rows, header)
  lib/
    auth.ts               Better Auth setup
    db.ts                 MongoDB client and indexes
    session.ts            server-side session check
    todos.ts              all list and item queries, filtered by user
    validation.ts         Zod schemas
  proxy.ts                redirects signed-out visitors to /login
```

## Known issues and limits

- No password reset by email yet.
- No automated tests yet; features were checked by hand against ATF's brief.

## Team

- Anthony Saah: team lead, front end
- Vincent Kwaku Kpemlie: backend
- Robert Quaye: AI and code quality
- David Quarshie: data and evaluation
- Godfred Tenkorang: partner and user lead
