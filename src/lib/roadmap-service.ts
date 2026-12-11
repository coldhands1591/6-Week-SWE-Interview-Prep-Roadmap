import { getDb } from "@/db";
import { taskProgress, userPreferences, weekNotes } from "@/db/schema";
import {
  type RoadmapState,
  type ViewMode,
  VALID_WEEKS,
} from "@/data/roadmap";

export async function getRoadmapState(): Promise<RoadmapState> {
  const db = await getDb();
  const [progressRows, noteRows, prefRows] = await Promise.all([
    db.select().from(taskProgress),
    db.select().from(weekNotes),
    db.select().from(userPreferences).limit(1),
  ]);
  const prefRow = prefRows[0];

  const completed: Record<string, boolean> = {};
  for (const row of progressRows) {
    if (row.completed) {
      completed[row.taskId] = true;
    }
  }

  const notes: Record<string, string> = {};
  for (const row of noteRows) {
    if (row.content) {
      notes[row.week] = row.content;
    }
  }

  const currentView: ViewMode =
    prefRow?.currentView === "weekly" ||
    prefRow?.currentView === "dsa" ||
    prefRow?.currentView === "systemDesign"
      ? prefRow.currentView
      : "overview";
  const selectedWeek =
    prefRow && VALID_WEEKS.has(prefRow.selectedWeek)
      ? prefRow.selectedWeek
      : "01";

  return {
    completed,
    notes,
    currentView,
    selectedWeek,
  };
}
