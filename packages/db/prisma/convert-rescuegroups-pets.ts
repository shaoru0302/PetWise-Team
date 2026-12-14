import fs from "node:fs";
import path from "node:path";

type RescueAnimal = {
    id: string;
    attributes?: {
        name?: string | null;
        breedPrimary?: string | null;
        breedString?: string | null;
        sex?: string | null;
        ageString?: string | null;
        ageGroup?: string | null;
        sizeGroup?: string | null;
        activityLevel?: string | null;
        descriptionText?: string | null;
        pictureThumbnailUrl?: string | null;
    };
    relationships?: {
        species?: {
            data?: Array<{
                id: string;
            }>;
        };
        pictures?: {
            data?: Array<{
                id: string;
            }>;
        };
    };
};

type RescueResponse = {
    data: RescueAnimal[];
    included?: Array<{
        type: string;
        id: string;
        attributes?: {
            original?: { url?: string };
        };
    }>;
};

function cleanText(value: string | null | undefined): string | null {
    if (!value) return null;

    return value
        .replace(/\u00A0/g, " ")   // non-breaking space
        .replace(/\u2011/g, "-")   // non-breaking hyphen
        .replace(/[\u2012\u2013\u2014\u2015]/g, "-") // dashes
        .replace(/[\u2018\u2019]/g, "'") // curly single quotes
        .replace(/[\u201C\u201D]/g, '"') // curly double quotes
        .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, "") // remove remaining non-ASCII
        .trim();
}

const speciesMap: Record<string, string> = {
    "3": "Cat",
    "8": "Dog",
};

const activityLevelMap: Record<string, string> = {
    "Slightly Active": "SlightlyActive",
    "Moderately Active": "ModeratelyActive",
    "Highly Active": "HighlyActive"
};

const inputPath = path.resolve(
    "../../docs/pet-data-sources/rescuegroups-sample-100.json",
);

const outputPath = path.resolve(
    "prisma/data/pets.json",
);

const raw = JSON.parse(
    fs.readFileSync(inputPath, "utf8"),
) as RescueResponse;

const pets = raw.data
    .map((animal) => {
        const attributes = animal.attributes ?? {};
        const speciesId =
            animal.relationships?.species?.data?.[0]?.id;

        const photos = (animal.relationships?.pictures?.data ?? []).flatMap(({ id }) => {
            const url = raw.included?.find(
                (picture) => picture.type === "pictures" && picture.id === id,
                )?.attributes?.original?.url;

            return url ? [url] : [];
        });
        
        const sex =
            attributes.sex === "Male" || attributes.sex === "Female"
                ? attributes.sex
                : null;
        
        const ageGroup =
            attributes.ageGroup === "Young" || attributes.ageGroup === "Adult" || attributes.ageGroup === "Senior"
                ? attributes.ageGroup
                : null;
        
        const size =
            attributes.sizeGroup === "Small" || attributes.sizeGroup === "Medium" || attributes.sizeGroup === "Large"
                ? attributes.sizeGroup
                : null;

        return {
            externalPetId: animal.id,
            name: cleanText(attributes.name),
            breed: cleanText(
                attributes.breedPrimary ??
                attributes.breedString ??
                null
            ),
            species: speciesId
                ? speciesMap[speciesId] ?? null
                : null,
            sex,
            age: cleanText(attributes.ageString),
            ageGroup,
            size,
            activityLevel: attributes.activityLevel
                ? activityLevelMap[attributes.activityLevel] ?? null
                : null,
            description: cleanText(attributes.descriptionText),
            thumbnailUrl: attributes.pictureThumbnailUrl ?? null,
            photos,
        };
    })
    .filter((pet) => {
        if (!pet.name) return false;
        if (!pet.species) return false;

        const excludedNames = [
            "Pre-Approval",
            "Not Sure",
            "Barn / Outside cats",
            "FOHA Sponsorship Dogs",
            "1Dog Not Listed",
            "My Purrrrrfect Partner",
            "Any Kitten",
            "Sponsor Joe Sanctuary 2016",
        ];

        return !excludedNames.some(
            (name) => pet.name?.toLowerCase() === name.toLowerCase(),
        );
    });

fs.writeFileSync(
    outputPath,
    JSON.stringify(pets, null, 2),
);

console.log(`Converted ${pets.length} pet records.`);
console.log(`Output: ${outputPath}`);