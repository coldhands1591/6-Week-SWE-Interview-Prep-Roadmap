import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { userPreferences } from "@/db/schema";
import { VALID_WEEKS } from "@/data/roadmap";

const patchPrefsSchema = z.object({
  currentView: z.enum(["overview", "weekly", "dsa", "systemDesign"]).optional(),
  selectedWeek: z
    .string()
    .refine((w) => VALID_WEEKS.has(w), "Invalid week")
    .optional(),
});

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const parsed = patchPrefsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const db = await getDb();
    const [existing] = await db.select().from(userPreferences).limit(1);
    const currentView =
      parsed.data.currentView ?? existing?.currentView ?? "overview";
    const selectedWeek =
      parsed.data.selectedWeek ?? existing?.selectedWeek ?? "01";
    const now = new Date();

    await db
      .insert(userPreferences)
      .values({
        id: 1,
        currentView,
        selectedWeek,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: userPreferences.id,
        set: {
          currentView,
          selectedWeek,
          updatedAt: now,
        },
      });

    return NextResponse.json({ currentView, selectedWeek });
  } catch (error) {
    console.error("PATCH /api/preferences error:", error);
    return NextResponse.json(
      { error: "Failed to update preferences" },
      { status: 500 }
    );
  }
}
