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
- `apps/web/components/PetCard.tsx`
- `apps/web/components/PetDescription.tsx`
- `apps/web/lib/browse-pets.ts`
- `apps/web/lib/mock-pets.ts`
- `packages/domain/src/queries/cost-estimate.ts`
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
- Descriptions up to 320 characters display in full. Longer descriptions show
  a word-bounded preview with a native disclosure to reveal or collapse the
  remaining text.
- The page displays age and size when available, or “Not Provided” otherwise.
- The current user's favorite record is looked up by user ID and pet external
  ID; other users' favorites are not exposed.
- The carousel displays the pet thumbnail when one is available and a labeled
  placeholder otherwise. The current pet model provides one thumbnail URL.
- The pet details page displays a large photo and a row of selectable thumbnails.
- The pet details page places the gallery, pet overview, and cost estimate in a
  responsive layout with balanced columns on wide screens and stacked sections
  on smaller screens. The cost estimate has enough width for its labels and
  ranges.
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
- The cost card displays a rough weekly care-time estimate based on the pet's
  species, size, age group, and activity level. A missing size, age group, or
  activity level is treated as medium, adult, or moderately active. It displays
  “Not Provided” if the species or any provided value is unsupported; the
  estimate does not depend on the signed-in user.
- Database and sandbox pets display age and size when those fields are
  available.
- Cat and dog monthly estimates use species-specific baseline ranges adjusted
  by age and size; unsupported or missing species has no estimate.
- Monthly estimates are calculated at request time and are not persisted.
- The bottom of a pet detail page shows up to three similar pets of the same
  species, excluding the current pet. Matching size and an age within two years
  are prioritized; ties are ordered by name and external ID.
- Similar pet cards use the standard browse card and preserve the current
  user's favorite state.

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
| Pet is a medium adult moderately active dog | The card displays 13 hours/week. |
| Size, age group, or activity level is missing | The estimate assumes medium, adult, or moderately active for it. |
| Species is missing or a provided care-time value is unsupported | Weekly care time displays “Not Provided”. |
| Age or size is missing | The pet details page displays “Not Provided” for that field. |
| Same-species pets are available | Up to three appear below the detail layout, with closest size and age matches first. |
| No other pet of the same species is available | The similar-pets section is omitted. |
| Description is longer than 320 characters | A short preview and “Read more” disclosure are shown; the disclosure can be collapsed with “Show less”. |

## Verify

Run `pnpm exec vitest run tests/integration/pet-details.test.ts`,
`pnpm exec vitest run tests/integration/pet-browse.test.ts`,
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
- Cat baseline monthly ranges are $20-$30 for food, $12-$22 for basic care, and
  $18-$30 for routine veterinary care. Dog baseline ranges are $35-$50,
  $18-$28, and $25-$40 respectively.
- Small pets use a 0.8 size factor, large pets use 1.4, and medium or unknown
  size uses 1.0. Pets younger than 2 years use a 1.15 age factor; pets 8 years
  or older use 1.3; other or unknown ages use 1.0. Each range endpoint is
  multiplied by both factors and rounded to the nearest dollar.
- Monthly estimates are calculated for both database and sandbox pets and are
  not persisted. A missing or unrecognized species produces no estimate.
- Weekly care hours are a rough, non-user-specific heuristic. Dogs start at
  10 hours/week and cats at 4; small, medium, and large size add 0, 1, and 2
  hours; young, adult, and senior age groups add 2, 0, and 1 hours; slightly,
  moderately, and highly active pets add 0, 2, and 4 hours. A missing size,
  age group, or activity level uses the medium, adult, or moderately active
  value. The estimate is unavailable when the species is missing or
  unsupported, or when a provided size, age group, or activity level is
  unsupported.
- Similar pets are selected from the database listing or shared sample fallback.
  Size matches and ages within two years each increase similarity ranking;
  ties are deterministic by name and external ID.

## Out of scope

- Uploading or editing pet photos.
