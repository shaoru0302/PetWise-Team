# @project/auth — authentication / identity

The authentication and identity layer for the web app, powered by Auth.js and
Prisma-backed database sessions.

## Public API

All exports come from `src/index.ts`:

| Export | What it does |
|---|---|
| `currentUserId()` | Returns the signed-in user's ID, or `null` when there is no session. |
| `auth()` | Reads the current Auth.js session. |
| `handlers` | Auth.js route handlers. |
| `signIn()` | Starts a configured sign-in flow. |
| `signOut()` | Signs out the current user. |

## Authentication setup

`src/auth.ts` configures Auth.js with:

- Google and Resend sign-in providers
- The Prisma adapter for user and session persistence
- Database-backed sessions
- A session callback that exposes the user ID as `session.user.id`

`currentUserId()` calls `auth()` and returns the session user's ID, or `null`
if the session or user ID is unavailable. Identity is derived from the session;
callers should not trust a user ID supplied by the client.

## Dependencies

- `next-auth` — Auth.js configuration and session handling
- `@auth/prisma-adapter` — Prisma persistence for Auth.js
- `@project/db` — shared Prisma client
- `next` — Next.js server integration