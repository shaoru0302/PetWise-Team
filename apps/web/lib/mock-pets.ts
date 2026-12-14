type MockPet = {
  externalPetId: string;
  petName: string;
  species: string;
  breed: string;
  age: string;
  ageGroup?: string;
  size: string;
  activityLevel?: string;
  score: number;
  description: string;
  photoUrl: string;
};

export const MOCK_PETS: MockPet[] = [
  {
    externalPetId: "sandbox-buddy",
    petName: "Buddy",
    species: "Dog",
    breed: "Golden Retriever Mix",
    age: "2 years",
    ageGroup: "Adult",
    size: "Medium (40 lbs)",
    activityLevel: "HighlyActive",
    score: 0.35,
    description:
      "Buddy is a friendly, energetic dog who loves people and outdoor adventures.",
    photoUrl: "https://loremflickr.com/800/600/goldenretriever?lock=1",
  },
  {
    externalPetId: "sandbox-luna",
    petName: "Luna",
    species: "Cat",
    breed: "Domestic Shorthair",
    age: "1 year",
    ageGroup: "Young",
    size: "Small (10 lbs)",
    activityLevel: "ModeratelyActive",
    score: 0.86,
    description:
      "Luna is a curious, affectionate cat who enjoys sunny naps and gentle play.",
    photoUrl: "https://loremflickr.com/800/600/cat,shorthair?lock=2",
  },
  {
    externalPetId: "sandbox-max",
    petName: "Max",
    species: "Dog",
    breed: "Labrador Mix",
    age: "9 years",
    ageGroup: "Senior",
    size: "Large (65 lbs)",
    activityLevel: "HighlyActive",
    score: 0.07,
    description:
      "Max is an outgoing companion who loves walks, games, and learning new tricks.",
    photoUrl: "https://loremflickr.com/800/600/labrador?lock=3",
  },
  {
    externalPetId: "sandbox-milo",
    petName: "Milo",
    species: "Cat",
    breed: "Domestic Longhair",
    age: "4 years",
    ageGroup: "Adult",
    size: "Medium (12 lbs)",
    activityLevel: "SlightlyActive",
    score: 0.72,
    description:
      "Milo is a calm, fluffy cat who likes quiet company and cozy places to relax.",
    photoUrl: "https://loremflickr.com/800/600/cat,longhair?lock=4",
  },
  {
    externalPetId: "sandbox-bella",
    petName: "Bella",
    species: "Dog",
    breed: "Beagle Mix",
    age: "2 years",
    ageGroup: "Adult",
    size: "Medium (25 lbs)",
    activityLevel: "HighlyActive",
    score: 0.94,
    description:
      "Bella is a cheerful, scent-loving dog who is always ready to explore.",
    photoUrl: "https://loremflickr.com/800/600/beagle?lock=5",
  },
  {
    externalPetId: "sandbox-charlie",
    petName: "Charlie",
    species: "Cat",
    breed: "Domestic Shorthair",
    age: "5 years",
    ageGroup: "Adult",
    size: "Medium (11 lbs)",
    activityLevel: "SlightlyActive",
    score: 0.4,
    description:
      "Charlie is a sweet, easygoing cat who enjoys a comfortable lap and a quiet home.",
    photoUrl: "https://loremflickr.com/800/600/cat,shorthair?lock=6",
  },
  {
    externalPetId: "sandbox-daisy",
    petName: "Daisy",
    species: "Dog",
    breed: "Corgi Mix",
    age: "3 years",
    size: "Small (24 lbs)",
    score: 0.81,
    description:
      "Daisy is a spunky, sociable dog who loves belly rubs and chasing tennis balls.",
    photoUrl: "https://loremflickr.com/800/600/corgi?lock=7",
  },
  {
    externalPetId: "sandbox-oliver",
    petName: "Oliver",
    species: "Cat",
    breed: "Tabby",
    age: "6 years",
    size: "Medium (13 lbs)",
    score: 0.58,
    description:
      "Oliver is a laid-back cat who enjoys window watching and head scratches.",
    photoUrl: "https://loremflickr.com/800/600/cat,tabby?lock=8",
  },
  {
    externalPetId: "sandbox-cooper",
    petName: "Cooper",
    species: "Dog",
    breed: "Border Collie Mix",
    age: "4 years",
    size: "Medium (45 lbs)",
    score: 0.22,
    description:
      "Cooper is a smart, high-energy dog who thrives on puzzles, fetch, and long hikes.",
    photoUrl: "https://loremflickr.com/800/600/bordercollie?lock=9",
  },
  {
    externalPetId: "sandbox-willow",
    petName: "Willow",
    species: "Cat",
    breed: "Siamese Mix",
    age: "3 years",
    size: "Small (9 lbs)",
    score: 0.67,
    description:
      "Willow is a talkative, playful cat who loves attention and chasing feather toys.",
    photoUrl: "https://loremflickr.com/800/600/siamese,cat?lock=10",
  },
  {
    externalPetId: "sandbox-rocky",
    petName: "Rocky",
    species: "Dog",
    breed: "Boxer Mix",
    age: "7 years",
    size: "Large (70 lbs)",
    score: 0.49,
    description:
      "Rocky is a gentle, goofy senior who loves slow strolls and being near his people.",
    photoUrl: "https://loremflickr.com/800/600/boxer?lock=11",
  },
  {
    externalPetId: "sandbox-nala",
    petName: "Nala",
    species: "Cat",
    breed: "Calico",
    age: "8 months",
    size: "Small (6 lbs)",
    score: 0.91,
    description:
      "Nala is a lively kitten with a mischievous streak who loves climbing and pouncing.",
    photoUrl: "https://loremflickr.com/800/600/calico,cat?lock=12",
  },
  {
    externalPetId: "sandbox-lucy",
    petName: "Lucy",
    species: "Dog",
    breed: "Pit Bull Mix",
    age: "3 years",
    size: "Medium (50 lbs)",
    score: 0.76,
    description:
      "Lucy is a affectionate, wiggly dog who loves cuddles and meeting new people.",
    photoUrl: "https://loremflickr.com/800/600/pitbull?lock=13",
  },
  {
    externalPetId: "sandbox-leo",
    petName: "Leo",
    species: "Cat",
    breed: "Maine Coon Mix",
    age: "5 years",
    size: "Large (16 lbs)",
    score: 0.33,
    description:
      "Leo is a gentle giant who enjoys following his people around and lounging in sunbeams.",
    photoUrl: "https://loremflickr.com/800/600/mainecoon?lock=14",
  },
  {
    externalPetId: "sandbox-sadie",
    petName: "Sadie",
    species: "Dog",
    breed: "Australian Shepherd Mix",
    age: "1 year",
    size: "Medium (38 lbs)",
    score: 0.88,
    description:
      "Sadie is an eager, quick-learning pup who loves agility games and long runs.",
    photoUrl: "https://loremflickr.com/800/600/australianshepherd?lock=15",
  },
  {
    externalPetId: "sandbox-simba",
    petName: "Simba",
    species: "Cat",
    breed: "Orange Tabby",
    age: "2 years",
    size: "Medium (11 lbs)",
    score: 0.62,
    description:
      "Simba is a confident, food-motivated cat who loves attention and a good game of chase.",
    photoUrl: "https://loremflickr.com/800/600/cat,orange?lock=16",
  },
  {
    externalPetId: "sandbox-bailey",
    petName: "Bailey",
    species: "Dog",
    breed: "Poodle Mix",
    age: "6 years",
    size: "Small (18 lbs)",
    score: 0.14,
    description:
      "Bailey is a sweet, mellow companion who enjoys short walks and warm laps.",
    photoUrl: "https://loremflickr.com/800/600/poodle?lock=17",
  },
  {
    externalPetId: "sandbox-penny",
    petName: "Penny",
    species: "Cat",
    breed: "Tortoiseshell",
    age: "4 years",
    size: "Small (8 lbs)",
    score: 0.45,
    description:
      "Penny is a spirited cat with big opinions who bonds deeply with her favorite person.",
    photoUrl: "https://loremflickr.com/800/600/cat,tortoiseshell?lock=18",
  },
  {
    externalPetId: "sandbox-teddy",
    petName: "Teddy",
    species: "Dog",
    breed: "Shih Tzu Mix",
    age: "10 years",
    size: "Small (14 lbs)",
    score: 0.28,
    description:
      "Teddy is a calm, cuddly senior who loves soft blankets and quiet afternoons.",
    photoUrl: "https://loremflickr.com/800/600/shihtzu?lock=19",
  },
  {
    externalPetId: "sandbox-zoe",
    petName: "Zoe",
    species: "Cat",
    breed: "Domestic Shorthair",
    age: "10 months",
    size: "Small (7 lbs)",
    score: 0.93,
    description:
      "Zoe is a bouncy, adventurous kitten who is into everything and loves to play.",
    photoUrl: "https://loremflickr.com/800/600/cat,shorthair?lock=20",
  },
  {
    externalPetId: "sandbox-duke",
    petName: "Duke",
    species: "Dog",
    breed: "German Shepherd Mix",
    age: "5 years",
    size: "Large (75 lbs)",
    score: 0.54,
    description:
      "Duke is a loyal, watchful dog who is devoted to his family and loves a job to do.",
    photoUrl: "https://loremflickr.com/800/600/germanshepherd?lock=21",
  },
  {
    externalPetId: "sandbox-ginger",
    petName: "Ginger",
    species: "Cat",
    breed: "Domestic Longhair",
    age: "7 years",
    size: "Medium (12 lbs)",
    score: 0.19,
    description:
      "Ginger is a dignified, quiet cat who enjoys gentle brushing and a calm household.",
    photoUrl: "https://loremflickr.com/800/600/cat,longhair?lock=22",
  },
  {
    externalPetId: "sandbox-oscar",
    petName: "Oscar",
    species: "Dog",
    breed: "Dachshund Mix",
    age: "4 years",
    size: "Small (20 lbs)",
    score: 0.71,
    description:
      "Oscar is a bold, curious dog with a big personality and a nose for adventure.",
    photoUrl: "https://loremflickr.com/800/600/dachshund?lock=23",
  },
];
