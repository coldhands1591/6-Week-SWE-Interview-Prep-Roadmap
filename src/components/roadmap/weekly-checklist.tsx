"use client";

import { useEffect, useRef, useState } from "react";
import { Network, PlayCircle } from "lucide-react";
import {
  ROADMAP_DATA,
  WEEKDAY_TRACK_KEYS,
  type RoadmapWeek,
  type TrackKey,
} from "@/data/roadmap";
import { getTrackProgress, getWeekProgress } from "@/lib/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { TaskLinks } from "@/components/roadmap/task-links";
import { cn } from "@/lib/utils";

interface WeeklyChecklistProps {
  selectedWeek: string;
  completed: Record<string, boolean>;
  notes: Record<string, string>;
  onSelectWeek: (week: string) => void;
  onToggleTask: (taskId: string) => void;
  onSaveNote: (week: string, content: string) => Promise<void>;
  onOpenDsaGuide: (week: string) => void;
  onOpenSdGuide: (week: string) => void;
}

function TrackDetailCard({
  weekObj,
  trackKey,
  isSunday,
  completed,
  onToggleTask,
  onOpenDsaGuide,
  onOpenSdGuide,
}: {
  weekObj: RoadmapWeek;
  trackKey: TrackKey;
  isSunday: boolean;
  completed: Record<string, boolean>;
  onToggleTask: (taskId: string) => void;
  onOpenDsaGuide?: (week: string) => void;
  onOpenSdGuide?: (week: string) => void;
}) {
  const item = weekObj.tracks[trackKey];
  const prog = getTrackProgress(weekObj, trackKey, completed);
  const isComplete = prog.done === prog.total && prog.total > 0;

  return (
    <Card
      className={cn(
        "p-5 sm:p-6 flex flex-col justify-between",
        isSunday
          ? "bg-gold-dim/25 border-gold-border"
          : "bg-card border-border"
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <Badge
            variant={isSunday ? "gold" : "secondary"}
            className="uppercase tracking-wider px-2.5 py-0.5"
          >
            {isSunday ? `SUNDAY · ${item.label}` : item.label}
          </Badge>
          <span
            className={cn(
              "font-mono text-xs",
              isComplete
                ? "text-emerald-400 font-semibold"
                : "text-muted-foreground"
            )}
          >
            {prog.done} / {prog.total} เสร็จสิ้น
          </span>
        </div>

        <h3 className="text-base sm:text-lg font-bold text-white">
          {item.shortTitle}
        </h3>
        <div className="flex flex-wrap items-center justify-between gap-2 mt-0.5 mb-4">
          <p className="text-xs sm:text-sm text-muted-foreground">
            {item.subtitle}
          </p>
          {trackKey === "dsa" && onOpenDsaGuide && (
            <Button
              variant="outline"
              size="sm"
              className="h-7 px-2.5 text-xs border-gold-border bg-gold-dim/40 text-gold hover:bg-gold-dim hover:text-amber-200"
              onClick={() => onOpenDsaGuide(weekObj.week)}
            >
              <PlayCircle className="size-3.5" />
              เนื้อหา + Animation
            </Button>
          )}
          {trackKey === "systemDesign" && onOpenSdGuide && (
            <Button
              variant="outline"
              size="sm"
              className="h-7 px-2.5 text-xs border-gold-border bg-gold-dim/40 text-gold hover:bg-gold-dim hover:text-amber-200"
              onClick={() => onOpenSdGuide(weekObj.week)}
            >
              <Network className="size-3.5" />
              เนื้อหา + Diagram
            </Button>
          )}
        </div>

        <div className="space-y-1 mb-4">
          {item.tasks.map((task) => {
            const isChecked = Boolean(completed[task.id]);
            return (
              <div
                key={task.id}
                className="p-2.5 rounded-xl hover:bg-secondary/60 transition-colors"
              >
                <label className="flex items-start gap-3 cursor-pointer">
                  <Checkbox
                    checked={isChecked}
                    onCheckedChange={() => onToggleTask(task.id)}
                    className="mt-1"
                  />
                  <span
                    className={cn(
                      "text-sm leading-relaxed select-none transition-colors",
                      isChecked
                        ? "line-through text-zinc-500"
                        : "text-zinc-200"
                    )}
                  >
                    {task.text}
                  </span>
                </label>
                {task.links && (
                  <div className="pl-7">
                    <TaskLinks links={task.links} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-2 p-3 rounded-xl bg-surface-950/70 border border-secondary text-xs text-zinc-300 leading-relaxed">
        <span className="text-gold font-semibold">Tip:</span> {item.tip}
      </div>
    </Card>
  );
}

export function WeeklyChecklist({
  selectedWeek,
  completed,
  notes,
  onSelectWeek,
  onToggleTask,
  onSaveNote,
  onOpenDsaGuide,
  onOpenSdGuide,
}: WeeklyChecklistProps) {
  const weekObj =
    ROADMAP_DATA.find((w) => w.week === selectedWeek) ?? ROADMAP_DATA[0];
  const weekProg = getWeekProgress(weekObj, completed);

  const [draftNote, setDraftNote] = useState(notes[weekObj.week] ?? "");
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">(
    "idle"
  );
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const statusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setDraftNote(notes[weekObj.week] ?? "");
    setSaveStatus("idle");
  }, [weekObj.week, notes]);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    };
  }, []);

  const handleNoteChange = (value: string) => {
    setDraftNote(value);
    setSaveStatus("saving");

    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (statusTimerRef.current) clearTimeout(statusTimerRef.current);

    const targetWeek = weekObj.week;
    debounceRef.current = setTimeout(async () => {
      await onSaveNote(targetWeek, value);
      setSaveStatus("saved");
      statusTimerRef.current = setTimeout(() => {
        setSaveStatus("idle");
      }, 1800);
    }, 450);
  };

  return (
    <div className="space-y-6">
      {/* Week Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {ROADMAP_DATA.map((w) => {
          const prog = getWeekProgress(w, completed);
          const isSelected = w.week === weekObj.week;

          return (
            <button
              key={w.week}
              type="button"
              onClick={() => onSelectWeek(w.week)}
              className={cn(
                "shrink-0 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all flex items-center gap-2.5 cursor-pointer",
                isSelected
                  ? "bg-primary text-primary-foreground border-primary font-bold shadow-lg"
                  : "bg-card hover:bg-secondary text-zinc-300 border-border"
              )}
            >
              <span className="font-mono">WEEK {w.week}</span>
              <span
                className={cn(
                  "font-mono text-xs px-1.5 py-0.5 rounded-md",
                  isSelected
                    ? "bg-zinc-950/15 text-zinc-950"
                    : prog.percent === 100
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-secondary text-muted-foreground"
                )}
              >
                {prog.done}/{prog.total}
              </span>
            </button>
          );
        })}
      </div>

      {/* Week Banner */}
      <Card className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-gold">
            WEEK {weekObj.week} FOCUS
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
            {weekObj.theme}
          </h2>
        </div>
        <div className="sm:min-w-[200px]">
          <div className="flex items-center justify-between text-xs font-mono mb-1.5">
            <span className="text-muted-foreground">ความคืบหน้าสัปดาห์นี้</span>
            <span className="text-gold font-bold">{weekProg.percent}%</span>
          </div>
          <Progress
            value={weekProg.percent}
            className="h-2"
            indicatorClassName="bg-gold bg-none"
          />
        </div>
      </Card>

      {/* 4 Parallel Chapters Grid (Mon–Sat) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {WEEKDAY_TRACK_KEYS.map((trackKey) => (
          <TrackDetailCard
            key={trackKey}
            weekObj={weekObj}
            trackKey={trackKey}
            isSunday={false}
            completed={completed}
            onToggleTask={onToggleTask}
            onOpenDsaGuide={onOpenDsaGuide}
            onOpenSdGuide={onOpenSdGuide}
          />
        ))}
      </div>

      {/* Sunday Live Mock Card */}
      <TrackDetailCard
        weekObj={weekObj}
        trackKey="mock"
        isSunday
        completed={completed}
        onToggleTask={onToggleTask}
      />

      {/* Personal Notes Card */}
      <Card className="p-5 sm:p-6">
        <div className="flex items-center justify-between mb-3">
          <label
            htmlFor="week-note-input"
            className="font-mono text-xs uppercase tracking-wider text-zinc-300"
          >
            Personal Notes · Week {weekObj.week}
          </label>
          <span
            className={cn(
              "text-xs transition-opacity",
              saveStatus === "saving"
                ? "text-amber-300 opacity-100"
                : saveStatus === "saved"
                  ? "text-emerald-400 opacity-100"
                  : "opacity-0"
            )}
          >
            {saveStatus === "saving"
              ? "กำลังบันทึกลง SQLite..."
              : "บันทึกอัตโนมัติลง SQLite แล้ว"}
          </span>
        </div>
        <Textarea
          id="week-note-input"
          rows={4}
          value={draftNote}
          onChange={(e) => handleNoteChange(e.target.value)}
          placeholder="จดบันทึกสรุป Pattern ที่เพิ่งเรียนรู้, ลิงก์ Repo, ฟีดแบ็กจาก Live Mock หรือคำถามที่เจอจากการสัมภาษณ์จริงในสัปดาห์นี้..."
        />
      </Card>
    </div>
  );
}
