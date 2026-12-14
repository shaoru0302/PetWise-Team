---
type: feature
---
# Users can browse all available pets

## Why

Users can explore pets before creating an account and open a pet's details
from the list.

## Where it lives

- `apps/web/app/page.tsx`
- `apps/web/app/pets/page.tsx`
- `apps/web/components/PetCard.tsx`
- `apps/web/lib/browse-pets.ts`
- `packages/domain/src/queries/pet.ts`

## Behavior

- The home page provides a “View Pets” link beside “Get Started”.
- `/pets` displays every pet record from the database, ordered by name and
  external ID, with a matching favorite control for signed-in users.
- When the database has no pets, `/pets` displays the shared sample pets so the
  browse-to-details flow remains available during local development.
- Each card links to `/petdetails/[petId]`.
- Signed-out visitors can browse pets; their cards show unsaved favorite
  controls.
- Signed-in visitors with an incomplete profile can browse pets, save their favorite pets, and prompt a warning in the console.
- Signed-in visitors with a complete profile will browse pets with compatibility scores.
- Navigating to `/pets` displays a loading screen with pet-card placeholders
  while the pet list loads.

## Examples

| State / input | Behavior |
|---|---|
| Database contains pet records | `/pets` displays all records in name order. |
| Database is empty | `/pets` displays the shared sample pets. |
| Visitor selects “View Pets” on the home page | The browser navigates to `/pets`. |
| `/pets` is loading | A labeled loading state displays placeholders for pet cards. |
| Visitor selects “View Details” on a card | The browser navigates to that pet's detail page. |
| Visitor is signed out | Pets remain browsable and favorite controls are initially unsaved. |
| Visitor is signed in with an incomplete profile                       | Pets remain browsable, favorite controls are saved, and the console logs a warning.                                                                   |
| Visitor is signed in with a complete profile                                                                      | Pets are shown in order of their calculated compatibility score.                                                                                                                                                      |

## Verify

Run `pnpm exec vitest run tests/integration/pet-browse.test.ts`,
`pnpm --filter @project/web typecheck`, and `pnpm build`. The integration test
covers both the database listing and empty-database sample fallback.

## Constraints & decisions

- Sample pets are only a fallback when the database has no pet records; they do
  not replace or augment a populated database listing.
- Age and size are supplied for sample pets but are not persisted in the
  current database pet model.

## Out of scope

- Filtering or searching the pet list.
- Managing pet records or importing new listings.
- Pet detail behavior, which is covered by
  [pet-details-gallery.md](./pet-details-gallery.md).
