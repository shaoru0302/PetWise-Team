# RescueGroups → PetWise Pet Field Mapping

## Sample
- 100 available animals retrieved from RescueGroups
- 52 Dogs
- 46 Cats
- 1 Horse
- 1 Rabbit

## Suggested Pet Fields

| RescueGroups field | PetWise field | Purpose |
|---|---|---|
| `id` | `externalId` | Unique RescueGroups ID, useful for upsert/deduplication |
| `name` | `name` | Pet card/details display |
| `breedPrimary` | `breed` | Display and filtering |
| `breedString` | `breedDescription` | More detailed breed display |
| `ageGroup` | `ageGroup` | Filtering and matching |
| `ageString` | `ageString` | Human-readable age |
| `sex` | `sex` | Display/filtering |
| `sizeGroup` | `sizeGroup` | Matching with user's living space |
| `sizeCurrent` | `weight` | Pet details |
| `sizeUOM` | `weightUnit` | Pet details |
| `activityLevel` | `activityLevel` | Matching with user's activity level |
| `energyLevel` | `energyLevel` | Matching fallback |
| `indoorOutdoor` | `indoorOutdoor` | Matching/details |
| `newPeopleReaction` | `newPeopleReaction` | Matching/details |
| `coatLength` | `coatLength` | Display/filtering |
| `descriptionText` | `description` | Pet details |
| `pictureThumbnailUrl` | `thumbnailUrl` | Pet card image |
| `pictureCount` | `pictureCount` | Pet details/gallery |
| `isAdoptionPending` | `isAdoptionPending` | Availability/status |
| `isCourtesyListing` | `isCourtesyListing` | Source metadata |
| `slug` | `slug` | Optional URL/display field |
| `createdDate` | `sourceCreatedAt` | Sync metadata |
| `updatedDate` | `sourceUpdatedAt` | Sync metadata |

## Matching Notes

Current Profile fields:

- `livingSpace`
- `activityLevel`
- `schedule`
- `budget`

Possible matching:

- `livingSpace` → `sizeGroup`, `indoorOutdoor`
- `activityLevel` → `activityLevel`, fallback to `energyLevel`
- `schedule` → may use `activityLevel`, `energyLevel`, and `ageGroup`
- `budget` → no direct match found yet in the sample; may require adoption fee or PetWise cost estimates

## Field Coverage From 100-Animal Sample

- `ageGroup`: 90/100
- `sizeGroup`: 77/100
- `activityLevel`: 47/100
- `energyLevel`: 35/100

Because some matching fields are missing, matching should support partial scores/fallbacks instead of requiring every field.

## Species Handling

The `available` endpoint returned:

- 52 Dogs
- 46 Cats
- 1 Horse
- 1 Rabbit

If PetWise MVP only supports dogs and cats, the import logic should explicitly filter by species rather than assuming the API only returns dogs and cats.

## Related Data Included

- 50 breeds
- 30 colors
- 65 locations
- 64 organizations
- 10 patterns
- 559 pictures
- 4 species
- 1 status