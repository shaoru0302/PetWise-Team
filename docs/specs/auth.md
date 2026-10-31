---
type: infrastructure
---
# Identity — the auth subsystem

How the web app establishes the current user and exposes authentication.

## Identity

- `packages/auth/` configures Auth.js with the Prisma adapter and database sessions.
- Google and Resend are the configured sign-in providers.
- `currentUserId()` returns the ID from the current Auth.js session, or `null` when no user is signed in.
- User identity comes from the session, not a client-supplied user ID.

## Auth.js integration

- `GET` and `POST` handlers are exposed at `/api/auth/[...nextauth]`.
- The session callback adds the database user ID to `session.user.id`.
- Server code can use `auth()`, `signIn()`, and `signOut()` through `@project/auth`.

## Authorization

- API handlers that require an authenticated user check `currentUserId()` and return `401` when it is `null`.
- Page access is handled by each page; there is no global middleware gate.

## Constraints & decisions

- Sessions use the database through the Prisma adapter.
- Changes to providers or session behavior are made in `packages/auth/src/auth.ts`.

## Key decisions

- [ADR-0003](../adr/0003-dev-identity-stub.md) records the rationale for the previous development identity stub.
