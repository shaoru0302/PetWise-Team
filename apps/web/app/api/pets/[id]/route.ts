import { currentUserId } from "@project/auth";
import { getPetById } from "@project/domain";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await currentUserId();
  if (!userId) {
    return Response.json(
      { error: { code: "UNAUTHENTICATED", message: "Sign in first" } },
      { status: 401 }
    );
  }

  const { id } = await params;
  const pet = await getPetById(id);

  if (!pet) {
    return Response.json(
      { error: { code: "NOT_FOUND", message: "Pet not found" } },
      { status: 404 }
    );
  }

  return Response.json({ pet });
}