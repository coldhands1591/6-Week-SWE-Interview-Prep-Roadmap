import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const taskProgress = sqliteTable("task_progress", {
  taskId: text("task_id").primaryKey(),
  completed: integer("completed", { mode: "boolean" }).notNull().default(false),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const weekNotes = sqliteTable("week_notes", {
  week: text("week").primaryKey(),
  content: text("content").notNull().default(""),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const userPreferences = sqliteTable("user_preferences", {
  id: integer("id").primaryKey(),
  currentView: text("current_view").notNull().default("overview"),
  selectedWeek: text("selected_week").notNull().default("01"),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});
