---
type: feature
---
# Pet details includes a photo carousel

## Why

People evaluating a pet can see its details and browse its available photos
before deciding whether to contact the shelter.

## Where it lives

- `apps/web/app/petdetails/[petId]/page.tsx`
- `apps/web/app/api/petdetails/[petId]/route.ts`
- `apps/web/components/PetPhotoCarousel.tsx`
- `apps/web/lib/mock-pets.ts`
- `packages/domain/src/queries/pet.ts`

## Behavior

- `/petdetails/[petId]` loads a pet by its external ID from the database or
  the shared sample pet list.
- Navigating to `/petdetails/[petId]` displays a loading screen shaped like the
  pet details layout while the pet loads.
- `GET /api/petdetails/[petId]` returns the pet or a `404 NOT_FOUND` error.
- An unknown pet ID renders the not-found page.
- The page displays the pet name, species, breed, sex, and description when
  those fields are available.
- The page decodes HTML entities in descriptions and renders the result as
  text, not markup.
- The page displays age and size when available, or “Not Provided” otherwise.
- The current user's favorite record is looked up by user ID and pet external
  ID; other users' favorites are not exposed.
- The carousel displays the pet thumbnail when one is available and a labeled
  placeholder otherwise. The current pet model provides one thumbnail URL.
- The pet details page displays a large photo and a row of selectable thumbnails.
- The pet details page places the gallery, pet overview, and cost estimate in a
  responsive layout where the overview is wider than the gallery on desktop
  and the sections stack on smaller screens.
- Previous and next controls move between photos and wrap at either end.
- Selecting a thumbnail displays that photo and marks its thumbnail as current.
- The gallery exposes accessible labels for navigation and the current photo.
- When a pet has no photos, the gallery displays a labeled placeholder.
- The monthly cost card notes that displayed prices are estimates and can vary
  by location.
- Cost amounts display as whole US dollars, rounded to the nearest dollar.
- The cost card receives monthly food, basic care, and routine vet ranges from
  the pet detail data. Missing or non-numeric ranges display “Not Provided”; totals
  are shown only when all three ranges are present.
- The monthly total is the sum of the three category ranges. The yearly total
  is the monthly total multiplied by 12.
- Sandbox monthly estimates are derived from species, size, and age; database
  pets show missing values until the pet data model supplies them.
- Sandbox pets provide sample age, size, and descriptions; these fields are not
  persisted in the database yet.

## Examples

| State / input | Behavior |
|---|---|
| Gallery has multiple photos | First photo is shown with selectable thumbnails. |
| Next control is used on the last photo | First photo becomes active. |
| A thumbnail is selected | Its photo becomes the large image. |
| Gallery has no photos | A labeled pet placeholder is shown. |
| Page is viewed on a narrow screen | Gallery, overview, and cost estimate stack vertically. |
| `/petdetails/{unknownId}` is requested | The not-found page is rendered. |
| Pet details are loading | A labeled loading state displays placeholders for the gallery, overview, and cost estimate. |
| `GET /api/petdetails/{unknownId}` | Returns `404 NOT_FOUND`. |
| Pet is saved by the current user | The favorite button receives that user's favorite record ID. |
| A monthly cost range is missing | Its row and both totals display “Not Provided”. |
| All monthly ranges are available | Monthly and yearly totals display, with yearly equal to monthly multiplied by 12. |
| Age or size is missing | The pet details page displays “Not Provided” for that field. |

## Verify

Run `pnpm exec vitest run tests/integration/pet-details.test.ts`,
`pnpm --filter @project/web typecheck`, and `pnpm build`.
Open `/petdetails/{externalPetId}` for a seeded pet and an unknown ID to verify
the details and not-found states. Request `/api/petdetails/{externalPetId}` to
verify the JSON endpoint.

## Constraints & decisions

- The carousel is a small client component because selecting and navigating
  photos requires local UI state.
- The current Pet model stores one thumbnail URL; a multi-photo API or schema
  change is needed before the carousel can display a gallery of backend photos.
- Mock pets are a fallback for sample IDs so the browse-to-detail flow can be
  tried before those pets are stored in the database.
- Monthly costs are estimates derived from mock pet attributes and are not
  persisted in the database yet.

## Out of scope

- Uploading or editing pet photos.
