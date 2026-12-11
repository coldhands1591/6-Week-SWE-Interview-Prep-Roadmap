import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { weekNotes } from "@/db/schema";
import { VALID_WEEKS } from "@/data/roadmap";

const putNoteSchema = z.object({
  content: z.string().max(20000),
});

export async function PUT(
  request: Request,
  context: { params: Promise<{ week: string }> }
) {
  try {
    const { week } = await context.params;
    if (!VALID_WEEKS.has(week)) {
      return NextResponse.json({ error: "Invalid week" }, { status: 400 });
    }

    const body = await request.json();
    const parsed = putNoteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const now = new Date();
    const db = await getDb();
    await db
      .insert(weekNotes)
      .values({
        week,
        content: parsed.data.content,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: weekNotes.week,
        set: {
          content: parsed.data.content,
          updatedAt: now,
        },
      });

    return NextResponse.json({
      week,
      content: parsed.data.content,
    });
  } catch (error) {
    console.error("PUT /api/notes/[week] error:", error);
    return NextResponse.json(
      { error: "Failed to save note" },
      { status: 500 }
    );
  }
}
