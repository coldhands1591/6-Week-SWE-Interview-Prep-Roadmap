import {
  ROADMAP_DATA,
  TRACK_KEYS,
  type RoadmapWeek,
  type TrackKey,
} from "@/data/roadmap";

export interface ProgressStats {
  done: number;
  total: number;
  percent: number;
}

export function getTrackProgress(
  weekObj: RoadmapWeek,
  trackKey: TrackKey,
  completed: Record<string, boolean>
): ProgressStats {
  const tasks = weekObj.tracks[trackKey].tasks;
  const done = tasks.filter((t) => Boolean(completed[t.id])).length;
  const total = tasks.length;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  return { done, total, percent };
}

export function getWeekProgress(
  weekObj: RoadmapWeek,
  completed: Record<string, boolean>
): ProgressStats {
  let done = 0;
  let total = 0;
  for (const key of TRACK_KEYS) {
    const prog = getTrackProgress(weekObj, key, completed);
    done += prog.done;
    total += prog.total;
  }
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  return { done, total, percent };
}

export function getOverallProgress(
  completed: Record<string, boolean>
): ProgressStats {
  let done = 0;
  let total = 0;
  for (const week of ROADMAP_DATA) {
    const prog = getWeekProgress(week, completed);
    done += prog.done;
    total += prog.total;
  }
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  return { done, total, percent };
}
