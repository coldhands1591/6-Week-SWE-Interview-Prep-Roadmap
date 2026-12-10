import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { taskProgress, weekNotes } from "@/db/schema";

export async function POST() {
  try {
    const db = getDb();
    db.transaction((tx) => {
      tx.delete(taskProgress).run();
      tx.delete(weekNotes).run();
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
