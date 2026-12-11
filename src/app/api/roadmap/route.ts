import { NextResponse } from "next/server";
import { getRoadmapState } from "@/lib/roadmap-service";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const state = await getRoadmapState();
    return NextResponse.json(state);
  } catch (error) {
    console.error("GET /api/roadmap error:", error);
    return NextResponse.json(
      { error: "Failed to load roadmap state" },
      { status: 500 }
    );
  }
}
