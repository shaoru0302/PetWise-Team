---
type: feature
---

# Users can save pets, view them on `/favorites`, and remove them

## Why

Users compare many pets before deciding. Saving a pet lets them come back to
it later without searching again, and removing one keeps the list honest.

## Where it lives

- `apps/web/app/favorites/page.tsx` — Server Component; reads the list.
- `apps/web/app/favorites/loading.tsx` — skeleton while the read is pending.
- `apps/web/app/favorites/error.tsx` — client error boundary with retry.
- `apps/web/components/RemoveFavoriteButton.tsx` — client; the only write on
  this screen. `FavoriteHeart.tsx` is the save/unsave toggle for pet cards;
  both use `use-favorite-action.ts` and `apps/web/lib/fetch-with-timeout.ts`.
- `apps/web/app/sandbox/pets/page.tsx` — sandbox stand-in for `/pets` with
  mock pets, so the heart can be exercised until browse exists.
- `apps/web/app/api/favorites/route.ts` — `GET` (list), `POST` (add).
- `apps/web/app/api/favorites/[id]/route.ts` — `DELETE` (remove).
- `packages/domain/src/schemas/favorite.ts`, `queries/favorite.ts`
- `packages/db/prisma/migrations/0003_favorite_unique.sql` — unique
  `(userId, externalPetId)`.

## Behavior

- `GET /api/favorites` returns the current user's favorites, newest first.
- `POST /api/favorites` saves a pet for the current user. Saving a pet that is
  already saved returns `409 CONFLICT`; it never creates a second row.
- `DELETE /api/favorites/:id` removes one of the current user's favorites. An
  id that is unknown **or belongs to another user** returns `404 NOT_FOUND`.
- Every query is scoped by the current user; no user id is read from the
  request.
- Requests without a user identity return `401 UNAUTHENTICATED`.
- Invalid JSON returns `400 BAD_JSON`; invalid input returns `400 VALIDATION`.
- Saving for a user row that does not exist returns `404 NOT_FOUND`.
- A favorite stores a snapshot of the pet (`externalPetId`, `petName`,
  `species`, `breed`, `photoUrl`), so the list renders without joining `Pet`.
- Removal is a hard delete (`PetFavorite` has no `deletedAt`).

### `/favorites` screen

- **Where the read happens: on the server.** The list depends only on the
  session and the database, not on anything the browser knows, so the page is
  a Server Component and the data arrives with the HTML.
- **Where the write happens: in the browser.** `RemoveFavoriteButton` calls
  `DELETE`, then `router.refresh()` re-runs the server read.
- Each card links to `/pets/<externalPetId>`.
- The save heart (`FavoriteHeart`) uses the same write path: `POST` when not
  saved, `DELETE` when saved. A `409` on save and a `404` on remove both count
  as done.

| Region | State | What the user sees |
|---|---|---|
| List (read) | loading | `loading.tsx` skeleton cards; never a blank page |
| List (read) | empty | "No saved pets yet" with a primary **Browse pets** link to `/pets` |
| List (read) | error | `error.tsx` card with the message and a **Try again** button (`reset`) |
| List (read) | has data | One card per favorite, newest first |
| Remove (write) | idle | **Remove** button enabled |
| Remove (write) | pending | Button disabled, label "Removing…"; the card stays visible |
| Remove (write) | failed | Card stays; inline `role="alert"` message; **Remove** enabled again (retry). After a timeout the list is also refetched, so a removal that went through still disappears |
| Remove (write) | done | Card disappears after the refresh; if it was the last one, the empty state shows |

```mermaid
stateDiagram-v2
    [*] --> idle
    idle --> pending: click Remove
    pending --> done: 200, or 404 (already gone)
    pending --> failed: 5xx, network error, or 10 s timeout (timeout also refetches the list)
    failed --> pending: retry
    done --> [*]
```

## API endpoints

| Path | Method | Input schema | Error codes | Scoped by |
|---|---|---|---|---|
| `/api/favorites` | GET | None | `401` | current user |
| `/api/favorites` | POST | `CreateFavorite` | `400`, `401`, `409` | current user |
| `/api/favorites/:id` | DELETE | None | `401`, `404` | current user |

## Examples

| State / input | Behavior |
|---|---|
| POST a new pet | `201`, row exists for the current user |
| POST the same pet twice (or two simultaneous requests) | one `201`, the other `409`; one row |
| POST with an empty `petName` | `400 VALIDATION` |
| GET as user A after user B saved a pet | A's list does not include B's pet |
| DELETE another user's favorite id | `404 NOT_FOUND`; the row is untouched |
| DELETE an id twice | `200`, then `404`; the UI treats the second as done |
| User has no favorites | `/favorites` shows the empty state with **Browse pets** |
| Server stopped, click Remove | Card stays, error message shown, button usable again |
| Double-click **Remove**, or Enter twice | exactly one `DELETE` is sent |
| `DELETE` takes over 10 s but the server applies it | timeout message, list refetched, the card is gone |

## Verify

```bash
pnpm test
pnpm dev
```

Then, on `/favorites` with at least one saved pet:

1. **Slow it down** — DevTools → Network → Slow 4G, reload: skeleton shows.
2. **Break it** — stop the server, click **Remove**: error shown, card still
   there. Restart, click again: it is removed.
3. **Double it** — double-click **Remove**, then press Enter twice on the
   focused button: one request in the Network panel.
4. Delete all favorites: the empty state shows.

## Constraints & decisions

- The unique `(userId, externalPetId)` index is what makes "add" safe against
  double submits; the button state is a courtesy, the database is the guard.
- `404` on a repeated `DELETE` follows [web.md](../web.md); the client
  treats it as success because the user's intent (the favorite is gone) is met.
- Requests time out after 10 s on the client (`AbortController`) so a request
  that never returns becomes the error state, not a permanent "Removing…".
  A timeout only means the client stopped waiting; the server may still apply
  the request. So on timeout the screen refetches the list to show what
  actually happened, and retrying is safe because a repeated remove (`404`)
  or save (`409`) counts as done.
- Removal is not optimistic: the card stays until the server confirms.
- `PetFavorite` snapshots the pet and has no foreign key to `Pet`, so a
  favorite survives the pet being re-imported or removed. The card links by
  `externalPetId`; if `/pets/[id]` is keyed by `Pet.id`, the link target
  changes in a spec update.
- Identity is the dev stub ([ADR-0003](../../adr/0003-dev-identity-stub.md));
  real auth arrives later and does not change this contract.

## Out of scope

- The favorite heart on the real `/pets` and `/pets/[id]` — arrives with the
  pet browse and detail features (no spec yet); until then the sandbox page
  stands in.
- Pet browse and the `Pet` table — no spec yet.
- Optimistic updates, sorting, and filtering the favorites list.
