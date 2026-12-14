---
type: feature
---
# Users with a complete profile receive a compatibility score for each pet

<!--
Feature-spec template. A spec is EVERGREEN: present tense, a description of
the system as it is. It is first drafted when the behavior is first built,
and from then on any PR that changes the behavior updates the spec in the
same PR. No issue numbers, no dates, no history — git holds history, and
linkage is one-way (issues cite specs, never the reverse). Every section
below is required; if one is genuinely empty, say why in one line rather
than deleting it.
-->

## Why
The purpose of PetWise is to help users make informed adoption decisions by matching them to pets whose care would best fit their lifestyle and budget. The comptibility score is a way of quantifying this match; pets with a higher score are considered easier for the user to take care of compared to pets with a lower score. Users are required to have a complete profile so this score can be as accurate as possible.

## Where it lives
- `apps/web/components/PetCard.tsx`
- `apps/web/lib/browse-pets.ts`
- `packages/domain/src/queries/pet.ts`
- `packages/domain/src/queries/pet-compatibility.ts`

## Behavior
- The compatibility score between a user and a pet is calculated by adding their weighted individual `scheduleScore`, `budgetScore`, `sizeScore`, and `activityScore`
-  Each individual score is calculated via hardcoded conversion rates, then multiplied by a weight depending on the pet information provided (`monthlyCost` and `estimatedWeeklyHours` are guaranteed for every pet in our local database):
      Provided Pet Fields | `compatibilityScore` |
      |---|---|
      | `estimatedWeeklyHours`, `monthlyCost`,`size`, `activityLevel`  | 0.25 * `scheduleScore` + 0.25 * `budgetScore` + 0.25 * `sizeScore` + 0.25 * `activityScore` 
      | `estimatedWeeklyHours`, `monthlyCost`, `activityLevel`                                                     | 1/3 * `scheduleScore` + 1/3 * `budgetScore` + 1/3 * `activityScore                                                                                           |
      | `estimatedWeeklyHours`, `monthlyCost`, `size`                                                                                                 | 1/3 * `scheduleScore` + 1/3 * `budgetScore` + 1/3 * `sizeScore`                                                                                                                                                             |
      | `estimatedWeeklyHours`, `monthlyCost`                                                                                                                                    | 0.5 * `scheduleScore` + 0.5 * `budgetScore`                                                                                                                                                                                                                            |
 - `apps/web/components/PetCard.tsx` converts the `compatibilityScore` (0.0-1.0) to a percentage (0%-100%) and displays it on each pet card

## Examples
State / input | Behavior |
|---|---|
| User has complete profile and pet data is complete  | User is shown compatibility score on pet browsing page
| User has complete profile and pet data is missing `size`                                                    | User is shown compatibility score based only on schedule, budget, and activity level                                                       |
| User has complete profile and pet data is missing `activityLevel`                                                                                                            | User is shown compatibility score based only on schedule, budget, and living space                                                                                                                                           |
| User has complete profile and pet data is missing `size` and `activityLevel`                                                                                                                                                                             | User is shown compatibility score based only on schedule and budget                                                                                                                                                                                                                             |
| User has incomplete profile or is signed out                                                                                                                                                                                                                                                         | Compatibility scores are omitted from pet cards                                                                                                                                                                                                                                                                                                |

## Verify
Run `pnpm test` to verify scores are calculated as expected or null when user profile is incomplete/not provided. Run `pnpm dev`, then run `pnpm --filter @project/db seed:pets` in a separate terminal to retrieve local database pets. Sign in through the `/signin` page, complete user profile at `/profile`, then navigate to `/pets` to view calculated compatibility scores on each pet card, sorted in descending order.

## Constraints & decisions
- The following hardcoded conversion rates were chosen for each individual score:
  - `scheduleScore` (pet daily care hours is calculated from `estimatedWeeklyHours`/ 7
      Pet daily care hours - user estimated hours at home | Score |
      |---|---|
      |                                   0 or negative | 1
      | 1                                                | 0.9 |
      | 2                                                 | 0.8    |
      | 3                                                  | 0.6       |
      | 4                                                   | 0.3          |
      | 5 or more                                                     | 0             |

   - `budgetScore`
        Pet monthly cost - user monthly budget | Score |
        |---|---|
        | $0 or negative | 1
        | ~$5               | 0.9 |
        | ~$10                  | 0.7    |
        | ~$15                      | 0.5       |
        | ~$20                          | 0.3          |
        | Greater than $20                              | 0             |

  -  `sizeScore`
        Pet size (small, medium, large) vs user living space size (small, medium, large) | Score |
        |---|---|
        | Pet size <= user living space size | 1
        | Pet size = user living space size + 1 (ex: medium sized pet and small living space)                                   | 0.5 |
        | Pet size = user living space size + 2 (large sized pet and small living space)                                                                                                                      | 0.1    |

  -  `activityScore`
        Pet activity level (low, moderate, high) vs user activity level (low, moderate, high) | Score |
        |---|---|
        | Pet activity level <= user activity level | 1
        | Pet activity level = user activity level + 1 (ex: moderately active pet and low activity user)                                          | 0.7 |
        | Pet activity level = user activity level + 2 (highly active pet and low activity user)                                                                                                                                        | 0.3    |

- These hardcoded rates were used for the purposes of keeping our MVP simple
- The conversion rates for `budgetScore` and `sizeScore` are more conservative because of how difficult and time-consuming it can be to adjust one's budget and living space compared to repurposing free time and being more physically active

## Out of scope
- How pet monthly costs and weekly care hours are estimated, which are covered in [pet-details-gallery.md](./pet-details-gallery.md)
- The output when user profile is incomplete and when local pet database cannot be accessed, both of which are covered in [browse-pets.md](./browse-pets.md)
