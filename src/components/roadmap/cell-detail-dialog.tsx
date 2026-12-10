"use client";

import { ArrowRight, Network, PlayCircle } from "lucide-react";
import { ROADMAP_DATA, type TrackKey } from "@/data/roadmap";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TaskLinks } from "@/components/roadmap/task-links";
import { cn } from "@/lib/utils";

interface CellDetailDialogProps {
  selectedCell: { week: string; trackKey: TrackKey } | null;
  completed: Record<string, boolean>;
  onClose: () => void;
  onToggleTask: (taskId: string) => void;
  onGoToWeek: (week: string) => void;
  onOpenDsaGuide: (week: string) => void;
  onOpenSdGuide: (week: string) => void;
}

export function CellDetailDialog({
  selectedCell,
  completed,
  onClose,
  onToggleTask,
  onGoToWeek,
  onOpenDsaGuide,
  onOpenSdGuide,
}: CellDetailDialogProps) {
  const weekObj = selectedCell
    ? ROADMAP_DATA.find((w) => w.week === selectedCell.week)
    : null;
  const item =
    weekObj && selectedCell ? weekObj.tracks[selectedCell.trackKey] : null;
  const isSunday = selectedCell?.trackKey === "mock";

  return (
    <Dialog open={Boolean(selectedCell)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        {weekObj && item && (
          <>
            <DialogHeader>
              <Badge
                variant={isSunday ? "gold" : "secondary"}
                className="uppercase tracking-wider text-[11px] px-2.5 py-0.5 mb-1"
              >
                WEEK {weekObj.week} · {item.label}
              </Badge>
              <DialogTitle>
                {item.shortTitle} — {item.subtitle}
              </DialogTitle>
            </DialogHeader>

            <div className="p-5 overflow-y-auto space-y-4">
              <div className="space-y-2.5">
                {item.tasks.map((task) => {
                  const isChecked = Boolean(completed[task.id]);
                  return (
                    <div
                      key={task.id}
                      className="p-3 rounded-xl bg-secondary/50 hover:bg-secondary border border-border/70 transition-colors"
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

              <div className="p-3.5 rounded-xl bg-gold-dim/20 border border-gold-border/60 text-xs sm:text-sm text-zinc-200 leading-relaxed">
                <span className="text-gold font-semibold">คำแนะนำสำคัญ:</span>{" "}
                {item.tip}
              </div>

              {selectedCell?.trackKey === "dsa" && (
                <Button
                  variant="outline"
                  className="w-full border-gold-border bg-gold-dim/35 text-gold hover:bg-gold-dim hover:text-amber-100"
                  onClick={() => {
                    const week = weekObj.week;
                    onClose();
                    onOpenDsaGuide(week);
                  }}
                >
                  <PlayCircle className="size-4" />
                  เปิดเนื้อหาเจาะลึก + Interactive Animation (Week {weekObj.week})
                </Button>
              )}

              {selectedCell?.trackKey === "systemDesign" && (
                <Button
                  variant="outline"
                  className="w-full border-gold-border bg-gold-dim/35 text-gold hover:bg-gold-dim hover:text-amber-100"
                  onClick={() => {
                    const week = weekObj.week;
                    onClose();
                    onOpenSdGuide(week);
                  }}
                >
                  <Network className="size-4" />
                  เปิดเนื้อหา + Architecture Diagram (Week {weekObj.week})
                </Button>
              )}
            </div>

            <DialogFooter>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToWeek(weekObj.week);
                }}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-gold hover:underline font-medium cursor-pointer"
              >
                <span>ดูรายละเอียดเต็มของสัปดาห์นี้</span>
                <ArrowRight className="size-4" />
              </button>
              <Button variant="secondary" onClick={onClose}>
                ปิดหน้าต่าง
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
