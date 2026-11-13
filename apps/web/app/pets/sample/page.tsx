import PetDetailsCard from "../../../components/PetDetailsCard";
import Link from "next/link";

export default function SamplePetPage() {
  return (
    <main className="space-y-6">
      <div className="space-y-3">
        <Link
          href="/pets"
          className="inline-block text-sm font-medium text-[#3F6F91] hover:underline"
        >
          ← Back to all pets
        </Link>
        <p className="text-sm font-medium uppercase tracking-wide text-[#3F6F91]">
          Sample profile · Example content only
        </p>
      </div>

      <PetDetailsCard
        pet={{
          name: "Milo",
          species: "Dog",
          breed: "Mixed breed",
          age: "2 years",
          size: "Medium",
          sex: "Male",
          description:
            "This sample profile demonstrates the details shown for a pet.",
          behavior: ["Friendly", "Enjoys walks"],
        }}
      />
    </main>
  );
}
