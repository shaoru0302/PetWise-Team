import { getPetDetailsByExternalId } from "../../../../lib/pet-details";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ petId: string }> }
) {
  const { petId } = await params;
  const pet = await getPetDetailsByExternalId(petId);

  if (!pet) {
    return Response.json(
      { error: { code: "NOT_FOUND", message: "Pet not found" } },
      { status: 404 }
    );
  }

  return Response.json({ pet });
}
