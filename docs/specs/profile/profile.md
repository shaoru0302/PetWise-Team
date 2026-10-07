---
type: feature
---

# Users can create, view, and update a lifestyle profile

## Why

PetWise uses lifestyle information such as schedule, budget, living space,
and activity level to support future pet recommendations.

## Where it lives

- `apps/web/app/api/profile/route.ts`
- `apps/web/app/api/profile/patch-profile.ts`
- `apps/web/components/ProfileForm.tsx`
- `apps/web/app/page.tsx`
- `packages/domain/src/schemas/profile.ts`
- `packages/domain/src/queries/profile.ts`
- `tests/integration/profile.test.ts`

## Behavior

- `GET /api/profile` returns the current user's profile.
- `POST /api/profile` remains available as part of the existing API contract.
- `PATCH /api/profile` updates lifestyle profile data for an existing user.
- The current `ProfileForm` assumes the user was already created by the signup/account flow and uses `PATCH` only.
- Invalid JSON returns `400 BAD_JSON`.
- Invalid input returns `400 VALIDATION`.
- Updating a missing profile returns `404 NOT_FOUND`.
- Requests without a user identity return `401 UNAUTHENTICATED`.

## API endpoints

| Path | Method | Input schema | Error codes | Scoped by |
|---|---|---|---|---|
| `/api/profile` | GET | None | `401` | current user |
| `/api/profile` | POST | `CreateUserProfile` | `400`, `401` | current user |
| `/api/profile` | PATCH | `UpdateUserProfile` | `400`, `401`, `404` | current user |

## Examples

| State / input | Behavior |
|---|---|
| Valid profile update | Returns `200` |
| Budget is `-1` | Returns `400 VALIDATION` |
| PATCH for missing profile | Returns `404 NOT_FOUND` |

## Verify

Run:

```bash
pnpm dev
```
Then verify that the profile form can save a valid update and shows an error
when the budget is `-1`.

Run the integration test:

```bash
pnpm test:integration
```

## UI states

```mermaid
stateDiagram-v2
    [*] --> empty

    empty --> ready: complete required fields
    ready --> empty: clear required field
    ready --> submitting: submit

    submitting --> success: 200
    submitting --> error: 400 or 500 or network error

    error --> submitting: retry
    error --> ready: edit and form remains complete
    error --> empty: clear required field

    success --> ready: edit and form remains complete
    success --> empty: clear required field
```

### State transitions tested

- `empty -> ready`: completed all required fields.
- `ready -> empty`: cleared the Schedule field.
- `ready -> submitting`: clicked Update Profile with a complete form.
- `submitting -> success`: submitted valid data and received `200`.
- `submitting -> error`: submitted `-1` for budget and received `400 VALIDATION`.
- `submitting -> error`: stopped the server and triggered a network failure.
- `error -> submitting`: retried the request after the error.
- `error -> ready`: corrected the invalid value while keeping the form complete.
- `error -> empty`: cleared a required field after an error.
- `success -> ready`: edited a field after a successful save.
- `success -> empty`: cleared a required field after a successful save.

## Constraints & decisions

- `empty` and `ready` are derived from the form values instead of stored in
  separate React state.
- Network errors are caught so the form does not remain stuck in
  `submitting`.
- Authentication currently uses the starter development user.
- User/account creation belongs to the signup/account flow.
- The lifestyle `ProfileForm` assumes the current user already exists and
  updates lifestyle fields with `PATCH`.
- `POST /api/profile` is retained for the existing API contract but is not
  used by the current `ProfileForm`.

## Out of scope

- Final signup/signin flow
- User settings
- Pet matching
- Favorites
- Cost estimates