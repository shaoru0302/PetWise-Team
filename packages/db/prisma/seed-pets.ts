import fs from "node:fs";
import path from "node:path";
import { prisma } from "../src/index";

type PetSeed = {
  externalPetId: string;
  name: string | null;
  breed: string | null;
  species: string | null;
  sex: "Male" | "Female" | null;
  age: string | null;
  ageGroup: "Young" | "Adult" | "Senior" | null;
  size: "Small" | "Medium" | "Large" | null;
  activityLevel: "SlightlyActive" | "ModeratelyActive" | "HighlyActive" | null;
  description: string | null;
  thumbnailUrl: string | null;
  photos: string[];
};

const filePath = path.resolve(
  "prisma/data/pets.json",
);

const pets = JSON.parse(
  fs.readFileSync(filePath, "utf8"),
) as PetSeed[];

async function main() {
  for (const pet of pets) {
    await prisma.pet.upsert({
      where: {
        externalPetId: pet.externalPetId,
      },
      update: {
        name: pet.name,
        breed: pet.breed,
        species: pet.species,
        sex: pet.sex,
        age: pet.age,
        ageGroup: pet.ageGroup,
        size: pet.size,
        activityLevel: pet.activityLevel,
        description: pet.description,
        thumbnailUrl: pet.thumbnailUrl,
        photos: pet.photos,
      },
      create: {
        externalPetId: pet.externalPetId,
        name: pet.name,
        breed: pet.breed,
        species: pet.species,
        sex: pet.sex,
        age: pet.age,
        ageGroup: pet.ageGroup,
        size: pet.size,
        activityLevel: pet.activityLevel,
        description: pet.description,
        thumbnailUrl: pet.thumbnailUrl,
        photos: pet.photos,
      },
    });
  }

  console.log(`Seeded ${pets.length} pet records.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });