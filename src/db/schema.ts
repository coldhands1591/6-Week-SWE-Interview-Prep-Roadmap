import { pgTable, text, boolean, integer, timestamp } from "drizzle-orm/pg-core";

export const taskProgress = pgTable("task_progress", {
  taskId: text("task_id").primaryKey(),
  completed: boolean("completed").notNull().default(false),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const weekNotes = pgTable("week_notes", {
  week: text("week").primaryKey(),
  content: text("content").notNull().default(""),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const userPreferences = pgTable("user_preferences", {
  id: integer("id").primaryKey(),
  currentView: text("current_view").notNull().default("overview"),
  selectedWeek: text("selected_week").notNull().default("01"),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
