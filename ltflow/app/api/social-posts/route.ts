import { NextResponse } from "next/server";
import { getLinkedInPosts } from "@/services/linkedinService";

export async function GET() {
  const linkedin = await getLinkedInPosts();

  return NextResponse.json(
    { linkedin },
    {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
      },
    }
  );
}
