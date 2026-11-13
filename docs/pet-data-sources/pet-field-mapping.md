# RescueGroups → PetWise Pet Field Mapping

## Sample
- PetWise MVP scope: Dogs and Cats only
- 100 available animals retrieved from RescueGroups
- Sample includes multiple species and related breed, location, organization, and picture data

## Suggested Pet Fields

| RescueGroups field | PetWise field | Purpose | Coverage / Recommendation |
|---|---|---|---|
| `id` | `externalId` | Unique RescueGroups ID for deduplication/upsert | Core |
| `name` | `name` | Pet card and details display | Core |
| `breedPrimary` | `breed` | Display and filtering | Core |
| `breedString` | `breedDescription` | More detailed breed display | Optional |
| `ageGroup` | `ageGroup` | Filtering and matching | 90/100 |
| `ageString` | `ageString` | Human-readable age | Optional |
| `sex` | `sex` | Display and filtering | Core |
| `sizeGroup` | `sizeGroup` | Matching with user's living space | 77/100 |
| `sizeCurrent` | `weight` | Pet details | Optional |
| `sizeUOM` | `weightUnit` | Weight unit | Optional |
| `activityLevel` | `activityLevel` | Matching with user's activity level | 47/100; nullable |
| `energyLevel` | `energyLevel` | Additional/fallback matching signal | 35/100; nullable |
| `exerciseNeeds` | `exerciseNeeds` | Indicates how much exercise the pet needs; useful for matching | 28/100; nullable |
| `indoorOutdoor` | `indoorOutdoor` | Matching and pet details | Optional |
| `newPeopleReaction` | `newPeopleReaction` | Behavior/temperament information | Optional |
| `qualities` | `qualities` | Personality/preferences summary | 36/100; nullable |
| `coatLength` | `coatLength` | Display/filtering | Optional |
| `descriptionText` | `description` | Pet details/about section | Core |
| `pictureThumbnailUrl` | `thumbnailUrl` | Pet card image | Core |
| `pictureCount` | `pictureCount` | Pet details/gallery | Optional |
| `isCurrentVaccinations` | `isCurrentVaccinations` | Indicates whether vaccinations are up to date | 60/100; nullable |
| `isHousetrained` | `isHousetrained` | Pet details and compatibility | 61/100; nullable |
| `isSpecialNeeds` | `isSpecialNeeds` | Pet details and possible cost adjustment | 53/100; nullable |
| `specialNeedsDetails` | `specialNeedsDetails` | Additional special-needs information | 5/100; nice-to-have |
| `isCatsOk` | `isCatsOk` | Compatibility with cats | 47/100; nullable |
| `isDogsOk` | `isDogsOk` | Compatibility with dogs | 38/100; nullable |
| `isKidsOk` | `isKidsOk` | Compatibility with children | 42/100; nullable |
| `groomingNeeds` | `groomingNeeds` | Care/grooming information | 22/100; nice-to-have |
| `obedienceTraining` | `obedienceTraining` | Training information | 14/100; nice-to-have |
| `isYardRequired` | `isYardRequired` | Indicates whether a yard is required | 19/100; nice-to-have |
| `fenceNeeds` | `fenceNeeds` | Yard/fence requirements | 20/100; nice-to-have |
| `adoptionFeeString` | `adoptionFeeString` | One-time adoption fee; display separately and optionally include in first-year cost | 33/100; nullable |
| `isAdoptionPending` | `isAdoptionPending` | Availability/status | Optional |
| `isCourtesyListing` | `isCourtesyListing` | Source metadata | Optional |
| `slug` | `slug` | Optional URL/display field | Optional |
| `createdDate` | `sourceCreatedAt` | Source/import metadata | Optional |
| `updatedDate` | `sourceUpdatedAt` | Useful for future sync/upsert logic | Recommended |

### Notes

- Most matching and detail fields should be nullable or optional because RescueGroups does not populate them consistently for every animal.
- PetWise should still be able to display and match a pet when optional fields are missing.
- `activityLevel`, `energyLevel`, and `exerciseNeeds` are related but represent different information:
  - `activityLevel`: how active the pet is
  - `energyLevel`: the pet's general energy level
  - `exerciseNeeds`: how much exercise the pet requires
- `adoptionFeeString` is a one-time adoption fee and should not be treated as the monthly pet-care cost.
- Monthly/yearly cost estimates should be calculated by PetWise using its own MVP cost rules.
- `isCurrentVaccinations` represents vaccination status, not a full vaccination history.
- `isMicrochipped` was not populated for any animal in the current 100-animal sample, so it should not be required for the MVP.

## Matching Notes

Current Profile fields:

- `livingSpace`
- `activityLevel`
- `schedule`
- `budget`

Possible matching:

- `livingSpace` → `sizeGroup`, `indoorOutdoor`, `isYardRequired`, `fenceNeeds`
- `activityLevel` → `activityLevel`, `exerciseNeeds`, with `energyLevel` as an additional/fallback signal
- `schedule` → may use `activityLevel`, `exerciseNeeds`, `energyLevel`, and `ageGroup`
- `budget` → compare against PetWise's estimated monthly cost
- `adoptionFeeString` → display separately as a one-time adoption cost
- `isCatsOk`, `isDogsOk`, and `isKidsOk` → future household compatibility matching if corresponding User fields are added


## Field Coverage From 100-Animal Sample

Higher coverage:
- `ageGroup`: 90/100
- `sizeGroup`: 77/100
- `isHousetrained`: 61/100
- `isCurrentVaccinations`: 60/100
- `isSpecialNeeds`: 53/100

Moderate coverage:
- `activityLevel`: 47/100
- `isCatsOk`: 47/100
- `isKidsOk`: 42/100
- `isDogsOk`: 38/100
- `qualities`: 36/100
- `energyLevel`: 35/100
- `adoptionFeeString`: 33/100
- `exerciseNeeds`: 28/100

Lower coverage:
- `groomingNeeds`: 22/100
- `fenceNeeds`: 20/100
- `isYardRequired`: 19/100
- `obedienceTraining`: 14/100
- `specialNeedsDetails`: 5/100
- `isMicrochipped`: 0/100

Because many matching/detail fields are missing, PetWise should support partial matching and gracefully handle nullable fields.

## Species Handling

The `available` endpoint returned:

- 52 Dogs
- 46 Cats
- 1 Horse
- 1 Rabbit

PetWise MVP supports Dogs and Cats only.

The import logic should explicitly filter RescueGroups results so that only Dog and Cat records are stored in the local `Pet` table.

## Related Data Included

- 50 breeds
- 30 colors
- 65 locations
- 64 organizations
- 10 patterns
- 559 pictures
- 4 species
- 1 status