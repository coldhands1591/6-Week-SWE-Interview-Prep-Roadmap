"use client";

import { useCallback, useMemo, useState } from "react";
import { BookOpen, Database, Layers, Network, Zap } from "lucide-react";
import { toast } from "sonner";
import type { RoadmapState, TrackKey, ViewMode } from "@/data/roadmap";
import {
  getSdCaseForWeek,
  type SdCaseId,
} from "@/data/system-design-guides";
import { getOverallProgress } from "@/lib/progress";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DsaGuideDialog } from "@/components/dsa/dsa-guide-dialog";
import { DsaStudyHub } from "@/components/dsa/dsa-study-hub";
import { SdGuideDialog } from "@/components/system-design/sd-guide-dialog";
import { SdStudyHub } from "@/components/system-design/sd-study-hub";
import { CellDetailDialog } from "@/components/roadmap/cell-detail-dialog";
import { GuideDialog, type GuideType } from "@/components/roadmap/guide-dialog";
import { OverviewMatrix } from "@/components/roadmap/overview-matrix";
import { WeeklyChecklist } from "@/components/roadmap/weekly-checklist";

interface RoadmapDashboardProps {
  initialState: RoadmapState;
}

export function RoadmapDashboard({ initialState }: RoadmapDashboardProps) {
  const [completed, setCompleted] = useState<Record<string, boolean>>(
    initialState.completed
  );
  const [notes, setNotes] = useState<Record<string, string>>(
    initialState.notes
  );
  const [currentView, setCurrentView] = useState<ViewMode>(
    initialState.currentView
  );
  const [selectedWeek, setSelectedWeek] = useState<string>(
    initialState.selectedWeek
  );

  const [selectedCell, setSelectedCell] = useState<{
    week: string;
    trackKey: TrackKey;
  } | null>(null);
  const [guideType, setGuideType] = useState<GuideType>(null);
  const [dsaGuideWeek, setDsaGuideWeek] = useState<string | null>(null);
  const [sdGuideCaseId, setSdGuideCaseId] = useState<SdCaseId | null>(null);
  const [selectedSdCase, setSelectedSdCase] = useState<SdCaseId>("foundations");
  const [isResetting, setIsResetting] = useState(false);

  const overall = useMemo(() => getOverallProgress(completed), [completed]);

  const persistPreferences = useCallback(
    async (patch: { currentView?: ViewMode; selectedWeek?: string }) => {
      try {
        await fetch("/api/preferences", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patch),
        });
      } catch (err) {
        console.error("Failed to save preferences:", err);
      }
    },
    []
  );

  const handleToggleTask = useCallback(
    async (taskId: string) => {
      const nextValue = !completed[taskId];

      // Optimistic update
      setCompleted((prev) => {
        const next = { ...prev };
        if (nextValue) {
          next[taskId] = true;
        } else {
          delete next[taskId];
        }
        return next;
      });

      try {
        const res = await fetch(`/api/tasks/${encodeURIComponent(taskId)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ completed: nextValue }),
        });

        if (!res.ok) {
          throw new Error("Failed to persist task progress");
        }
      } catch (err) {
        console.error(err);
        // Rollback on failure
        setCompleted((prev) => {
          const rollback = { ...prev };
          if (nextValue) {
            delete rollback[taskId];
          } else {
            rollback[taskId] = true;
          }
          return rollback;
        });
        toast.error("บันทึกสถานะไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
      }
    },
    [completed]
  );

  const handleSaveNote = useCallback(async (week: string, content: string) => {
    setNotes((prev) => ({ ...prev, [week]: content }));
    try {
      const res = await fetch(`/api/notes/${encodeURIComponent(week)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (!res.ok) {
        throw new Error("Failed to save note");
      }
    } catch (err) {
      console.error(err);
      toast.error("บันทึกโน้ตไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
    }
  }, []);

  const handleSwitchView = useCallback(
    (view: string) => {
      const nextView: ViewMode =
        view === "weekly" || view === "dsa" || view === "systemDesign"
          ? view
          : "overview";
      setCurrentView(nextView);
      void persistPreferences({ currentView: nextView });
    },
    [persistPreferences]
  );

  const handleSelectWeek = useCallback(
    (week: string) => {
      setSelectedWeek(week);
      void persistPreferences({ selectedWeek: week });
    },
    [persistPreferences]
  );

  const handleJumpToWeek = useCallback(
    (week: string) => {
      setSelectedWeek(week);
      setCurrentView("weekly");
      void persistPreferences({ currentView: "weekly", selectedWeek: week });
    },
    [persistPreferences]
  );

  const handleConfirmReset = useCallback(async () => {
    setIsResetting(true);
    try {
      const res = await fetch("/api/reset", { method: "POST" });
      if (!res.ok) {
        throw new Error("Reset failed");
      }
      setCompleted({});
      setNotes({});
      toast.success("รีเซ็ตความคืบหน้าเรียบร้อยแล้ว");
    } catch (err) {
      console.error(err);
      toast.error("ไม่สามารถรีเซ็ตข้อมูลได้ กรุณาลองใหม่");
    } finally {
      setIsResetting(false);
    }
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <Tabs value={currentView} onValueChange={handleSwitchView}>
        {/* Header Section */}
        <Card className="p-5 sm:p-8 mb-6 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <p className="font-mono text-xs sm:text-sm text-gold tracking-wider uppercase mb-2">
                // weekly rhythm · mid-senior 2026–2027
              </p>
              <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Six weeks. Four parallel chapters.
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Badge
                  variant="gold"
                  className="gap-1.5 font-semibold tracking-wider uppercase px-3 py-1 rounded-full"
                >
                  <span className="size-2 rounded-full bg-gold animate-pulse" />
                  APPLY FROM DAY ONE
                </Badge>
                <span className="text-xs sm:text-sm text-muted-foreground">
                  กดที่ช่องใดก็ได้ในตาราง หรือสลับดูรายละเอียดรายสัปดาห์เพื่อติ๊กเช็กความคืบหน้า
                </span>
              </div>
            </div>

            {/* Overall Progress Card */}
            <div className="bg-secondary border border-border rounded-xl p-4 sm:min-w-[280px]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Overall Progress
                </span>
                <span className="text-lg font-mono font-bold text-gold">
                  {overall.percent}%
                </span>
              </div>
              <Progress value={overall.percent} />
              <div className="flex items-center justify-between mt-2.5 text-xs text-muted-foreground">
                <span>
                  {overall.done} / {overall.total} ภารกิจสำเร็จ
                </span>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <button
                      type="button"
                      className="text-zinc-500 hover:text-rose-400 transition-colors underline underline-offset-2 cursor-pointer"
                    >
                      รีเซ็ตทั้งหมด
                    </button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        ยืนยันการรีเซ็ตความคืบหน้า?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        การดำเนินการนี้จะล้างเครื่องหมายติ๊กถูกและโน้ตบันทึกทั้งหมดในแผน
                        6 สัปดาห์นี้ คุณแน่ใจหรือไม่?
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel disabled={isResetting}>
                        ยกเลิก
                      </AlertDialogCancel>
                      <AlertDialogAction
                        disabled={isResetting}
                        onClick={handleConfirmReset}
                      >
                        {isResetting ? "กำลังรีเซ็ต..." : "รีเซ็ตข้อมูล"}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </div>

          {/* Navigation & Quick Guides */}
          <div className="mt-6 pt-5 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <TabsList className="w-full sm:w-auto flex-wrap">
              <TabsTrigger value="overview">ตารางภาพรวม 6 สัปดาห์</TabsTrigger>
              <TabsTrigger value="weekly">
                เจาะลึกรายสัปดาห์ (Checklist)
              </TabsTrigger>
              <TabsTrigger value="dsa" className="gap-1.5">
                <BookOpen className="size-3.5 text-gold" />
                คลังความรู้ DSA
              </TabsTrigger>
              <TabsTrigger value="systemDesign" className="gap-1.5">
                <Network className="size-3.5 text-gold" />
                System Design
              </TabsTrigger>
            </TabsList>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
                size="sm"
                className="h-9 px-3.5 text-xs sm:text-sm"
                onClick={() => setGuideType("framework")}
              >
                <Layers className="size-4 text-gold" />
                6-Step System Design
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="h-9 px-3.5 text-xs sm:text-sm"
                onClick={() => setGuideType("ai")}
              >
                <Zap className="size-4 text-gold" />
                AI &amp; Mindset Tips
              </Button>
            </div>
          </div>
        </Card>

        {/* View 1: Overview Matrix */}
        <TabsContent value="overview">
          <OverviewMatrix
            completed={completed}
            onSelectCell={(week, trackKey) =>
              setSelectedCell({ week, trackKey })
            }
            onJumpToWeek={handleJumpToWeek}
          />
        </TabsContent>

        {/* View 2: Weekly Deep-Dive Checklist */}
        <TabsContent value="weekly">
          <WeeklyChecklist
            selectedWeek={selectedWeek}
            completed={completed}
            notes={notes}
            onSelectWeek={handleSelectWeek}
            onToggleTask={handleToggleTask}
            onSaveNote={handleSaveNote}
            onOpenDsaGuide={(week) => setDsaGuideWeek(week)}
            onOpenSdGuide={(week) => setSdGuideCaseId(getSdCaseForWeek(week))}
          />
        </TabsContent>

        {/* View 3: DSA Study Hub & Interactive Animations */}
        <TabsContent value="dsa">
          <DsaStudyHub
            selectedWeek={selectedWeek}
            onSelectWeek={handleSelectWeek}
          />
        </TabsContent>

        {/* View 4: System Design Study Hub & Interactive Diagrams */}
        <TabsContent value="systemDesign">
          <SdStudyHub
            selectedCaseId={selectedSdCase}
            onSelectCase={setSelectedSdCase}
          />
        </TabsContent>
      </Tabs>

      {/* Footer */}
      <footer className="mt-12 pt-6 border-t border-secondary text-center text-xs text-zinc-500 flex items-center justify-center gap-2">
        <Database className="size-3.5 text-gold/80" />
        <p>
          ข้อมูลความคืบหน้าและโน้ตทั้งหมดถูกบันทึกไว้ในฐานข้อมูล SQLite
          อัตโนมัติ (Drizzle ORM)
        </p>
      </footer>

      {/* Modals */}
      <CellDetailDialog
        selectedCell={selectedCell}
        completed={completed}
        onClose={() => setSelectedCell(null)}
        onToggleTask={handleToggleTask}
        onGoToWeek={handleJumpToWeek}
        onOpenDsaGuide={(week) => setDsaGuideWeek(week)}
        onOpenSdGuide={(week) => setSdGuideCaseId(getSdCaseForWeek(week))}
      />

      <DsaGuideDialog
        week={dsaGuideWeek}
        onClose={() => setDsaGuideWeek(null)}
      />

      <SdGuideDialog
        caseId={sdGuideCaseId}
        onClose={() => setSdGuideCaseId(null)}
      />

      <GuideDialog guideType={guideType} onClose={() => setGuideType(null)} />
    </div>
  );
}
