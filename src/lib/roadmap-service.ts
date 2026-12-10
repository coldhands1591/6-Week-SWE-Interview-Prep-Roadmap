import { getDb } from "@/db";
import { taskProgress, userPreferences, weekNotes } from "@/db/schema";
import {
  type RoadmapState,
  type ViewMode,
  VALID_WEEKS,
} from "@/data/roadmap";

export function getRoadmapState(): RoadmapState {
  const db = getDb();
  const progressRows = db.select().from(taskProgress).all();
  const noteRows = db.select().from(weekNotes).all();
  const prefRow = db.select().from(userPreferences).get();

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
