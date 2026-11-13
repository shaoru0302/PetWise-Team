---
type: feature
---

# Users can view a pet's details

## Why

Pet detail pages need to load the catalog record represented by their URL.

## Where it lives

- `apps/web/components/PetDetailsCard.tsx`

- `apps/web/app/page.tsx`
- `apps/web/app/pets/page.tsx`
- `apps/web/app/pets/loading.tsx`
- `apps/web/app/pets/sample/page.tsx`
- `apps/web/app/api/pets/[id]/route.ts`
- `apps/web/app/pets/[id]/page.tsx`
- `apps/web/app/pets/[id]/loading.tsx`
- `packages/domain/src/queries/pets.ts`
- `tests/integration/pet-detail.test.ts`

## Behavior

- `GET /api/pets/{id}` requires the current user identity and returns the matching catalog pet as `{ pet }`.
- The home page shows the newest catalog pet as a featured pet and links to its detail page; when the catalog is empty it shows an explanatory message.
- `/pets/{id}` renders the reusable pet details card with available photo, name, species, and breed; absent photos and extended details have explicit fallbacks.
- `/pets/{id}` shows an accessible skeleton while pet details are loading.
- `/pets` lists all catalog pets, newest first, with links to their detail pages, and includes a labeled sample card linking to `/pets/sample`.
- `/pets/sample` renders the sample pet details card and links back to `/pets`.
- `/pets` shows an accessible skeleton while the catalog list is loading.
- `/pets` links back to home, and pet detail pages link back to `/pets`.
- `PetDetailsCard` is a reusable presentation component with optional photo gallery, age, size, sex, description, vaccination, medical, behavior, favorite, shelter-contact, and browse-back props. It does not display monthly cost.
- The detail page uses the shared pet query and calls `notFound()` for an unknown ID.
- Unknown pet IDs return `404` with `{ error: { code: "NOT_FOUND", message: "Pet not found" } }`.
- The pet catalog is shared; the `Pet` model has no owner field. User-specific saved pets are handled separately by favorites.

## Examples

| State / input | Behavior |
|---|---|
| Visit `/pets` with catalog pets | Shows pets newest first; each links to its detail page |
| Visit `/pets` with an empty catalog | Shows a sample card and explains that no catalog pets are available |
| Select the sample card | Opens the sample pet details page |
| Catalog contains pets | Home page features the newest pet |
| Catalog is empty | Home page explains that no featured pet is available |
| Existing pet ID | Returns `200` with the pet record |
| Existing pet ID with no photo or breed | Shows a photo placeholder and "Not specified" breed |
| Unknown pet ID on the detail page | Renders the not-found page |
| Unknown pet ID | Returns `404 NOT_FOUND` |
| Request without an identity | Returns `401 UNAUTHENTICATED` |

## Verify

Run `pnpm test:integration` to verify the pet lookup and featured-pet selection. Run `pnpm typecheck` to verify the pages.

## Constraints & decisions

- This endpoint reads the internal `Pet.id`; it does not search by `externalPetId`.
- It does not create, update, or delete catalog records.
- The catalog query is not user-scoped because catalog pets are shared and the `Pet` model has no `userId`.
- Age, sex, vaccination records, costs, shelter contact details, and favorite actions are not displayed because the current pet model does not provide them.
- The featured pet is selected by newest `createdAt`; this is not a recommendation or a user-specific match.

## Out of scope

- Searching and filtering pets.
- Managing saved pets, which belongs to the favorites API.
