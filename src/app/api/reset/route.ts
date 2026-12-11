import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { taskProgress, weekNotes } from "@/db/schema";

export async function POST() {
  try {
    const db = await getDb();
    await db.transaction(async (tx) => {
      await tx.delete(taskProgress);
      await tx.delete(weekNotes);
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("POST /api/reset error:", error);
    return NextResponse.json(
      { error: "Failed to reset progress" },
      { status: 500 }
    );
  }
}
