"use client";

import {
  ROADMAP_DATA,
  WEEKDAY_TRACK_KEYS,
  type TrackKey,
} from "@/data/roadmap";
import { getTrackProgress, getWeekProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

interface OverviewMatrixProps {
  completed: Record<string, boolean>;
  onSelectCell: (week: string, trackKey: TrackKey) => void;
  onJumpToWeek: (week: string) => void;
}

export function OverviewMatrix({
  completed,
  onSelectCell,
  onJumpToWeek,
}: OverviewMatrixProps) {
  return (
    <div className="space-y-4">
      {/* Desktop Column Group Headers */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-3 mb-2">
        <div className="col-span-1 bg-card border border-border rounded-xl py-2 text-center font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Weeks
        </div>
        <div className="col-span-9 bg-card border border-border rounded-xl py-2 text-center font-mono text-[11px] uppercase tracking-wider text-zinc-300">
          Monday – Saturday
        </div>
        <div className="col-span-2 bg-gold-dim/70 border border-gold-border rounded-xl py-2 text-center font-mono text-[11px] uppercase tracking-wider text-gold">
          Sunday
        </div>
      </div>

      {/* Desktop Track Headers */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-3 mb-3">
        <div className="col-span-1 bg-secondary/70 border border-border rounded-xl py-2 text-center font-mono text-xs text-muted-foreground">
          WEEK
        </div>
        <div className="col-span-9 grid grid-cols-4 gap-3">
          <div className="bg-secondary/70 border border-border rounded-xl py-2 text-center font-mono text-xs text-zinc-300">
            DSA
          </div>
          <div className="bg-secondary/70 border border-border rounded-xl py-2 text-center font-mono text-xs text-zinc-300">
            SYSTEM DESIGN
          </div>
          <div className="bg-secondary/70 border border-border rounded-xl py-2 text-center font-mono text-xs text-zinc-300">
            PROJECT
          </div>
          <div className="bg-secondary/70 border border-border rounded-xl py-2 text-center font-mono text-xs text-zinc-300">
            CAREER
          </div>
        </div>
        <div className="col-span-2 bg-gold-dim/50 border border-gold-border rounded-xl py-2 text-center font-mono text-xs text-gold">
          LIVE MOCK
        </div>
      </div>

      {/* 6 Week Rows */}
      <div className="space-y-4 lg:space-y-3">
        {ROADMAP_DATA.map((weekObj) => {
          const weekProg = getWeekProgress(weekObj, completed);
          const mockItem = weekObj.tracks.mock;
          const mockProg = getTrackProgress(weekObj, "mock", completed);
          const mockComplete =
            mockProg.done === mockProg.total && mockProg.total > 0;

          return (
            <div
              key={weekObj.week}
              className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3 lg:p-0 rounded-2xl bg-card/60 lg:bg-transparent border border-border lg:border-0"
            >
              {/* Column 1: Week Badge */}
              <button
                type="button"
                onClick={() => onJumpToWeek(weekObj.week)}
                className="lg:col-span-1 flex lg:flex-col items-center justify-between lg:justify-center gap-1 px-4 py-3 lg:p-3 rounded-xl bg-gold-dim/30 hover:bg-gold-dim/50 border border-gold-border/70 transition-all text-left lg:text-center group cursor-pointer"
              >
                <div className="flex lg:flex-col items-baseline lg:items-center gap-2 lg:gap-0">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-gold/80">
                    WEEK
                  </span>
                  <span className="font-mono text-2xl font-bold text-white group-hover:text-gold transition-colors">
                    {weekObj.week}
                  </span>
                </div>
                <span
                  className={cn(
                    "font-mono text-[11px]",
                    weekProg.percent === 100
                      ? "text-emerald-400 font-semibold"
                      : "text-muted-foreground"
                  )}
                >
                  {weekProg.percent}%
                </span>
              </button>

              {/* Columns 2–5: Monday – Saturday */}
              <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {WEEKDAY_TRACK_KEYS.map((trackKey) => {
                  const item = weekObj.tracks[trackKey];
                  const prog = getTrackProgress(weekObj, trackKey, completed);
                  const isComplete = prog.done === prog.total && prog.total > 0;

                  return (
                    <button
                      key={trackKey}
                      type="button"
                      onClick={() => onSelectCell(weekObj.week, trackKey)}
                      className={cn(
                        "text-left p-4 rounded-xl border transition-all flex flex-col justify-between gap-2.5 group cursor-pointer",
                        isComplete
                          ? "bg-emerald-950/20 border-emerald-500/40 hover:border-emerald-400/70"
                          : "bg-card hover:bg-secondary border-border hover:border-zinc-500"
                      )}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            {item.label}
                          </span>
                          <span
                            className={cn(
                              "font-mono text-[10px] px-1.5 py-0.5 rounded",
                              isComplete
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "bg-secondary text-muted-foreground"
                            )}
                          >
                            {prog.done}/{prog.total}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-zinc-100 group-hover:text-white leading-snug">
                          {item.shortTitle}
                        </p>
                      </div>
                      <p className="text-[11px] text-muted-foreground line-clamp-2">
                        {item.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Column 6: Sunday Live Mock */}
              <button
                type="button"
                onClick={() => onSelectCell(weekObj.week, "mock")}
                className={cn(
                  "lg:col-span-2 text-left p-4 rounded-xl border transition-all flex flex-col justify-between gap-2.5 group cursor-pointer",
                  mockComplete
                    ? "bg-emerald-950/25 border-emerald-500/50 hover:border-emerald-400"
                    : "bg-gold-dim/35 hover:bg-gold-dim/55 border-gold-border hover:border-gold"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-gold">
                      {mockItem.label}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[10px] px-1.5 py-0.5 rounded",
                        mockComplete
                          ? "bg-emerald-500/20 text-emerald-400"
                          : "bg-gold-dim text-gold"
                      )}
                    >
                      {mockProg.done}/{mockProg.total}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-amber-100 group-hover:text-white leading-snug">
                    {mockItem.shortTitle}
                  </p>
                </div>
                <p className="text-[11px] text-amber-200/70 line-clamp-2">
                  {mockItem.subtitle}
                </p>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
