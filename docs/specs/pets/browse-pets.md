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
- `packages/domain/src/queries/pet.ts`

## Behavior

- The home page provides a “View Pets” link beside “Get Started”.
- `/pets` displays every pet record from the database, ordered by name and
  external ID, with a matching favorite control for signed-in users.
- When the database has no pets, `/pets` displays the shared sample pets so the
  browse-to-details flow remains available during local development.
- When the signed-in user's profile is complete, pets are ordered by
  compatibility score. A pet without a size has no score, shows no match
  badge, and is listed after scored pets.
- Each card links to `/petdetails/[petId]`.
- Signed-out visitors can browse pets; their cards show unsaved favorite
  controls.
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
