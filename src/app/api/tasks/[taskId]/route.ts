import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { taskProgress } from "@/db/schema";
import { VALID_TASK_IDS } from "@/data/roadmap";

const patchTaskSchema = z.object({
  completed: z.boolean(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ taskId: string }> }
) {
  try {
    const { taskId } = await context.params;
    if (!VALID_TASK_IDS.has(taskId)) {
      return NextResponse.json({ error: "Invalid task ID" }, { status: 400 });
    }

    const body = await request.json();
    const parsed = patchTaskSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const now = new Date();
    const db = await getDb();
    await db
      .insert(taskProgress)
      .values({
        taskId,
        completed: parsed.data.completed,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: taskProgress.taskId,
        set: {
          completed: parsed.data.completed,
          updatedAt: now,
        },
      });

    return NextResponse.json({
      taskId,
      completed: parsed.data.completed,
    });
  } catch (error) {
    console.error("PATCH /api/tasks/[taskId] error:", error);
    return NextResponse.json(
      { error: "Failed to update task progress" },
      { status: 500 }
    );
  }
}
