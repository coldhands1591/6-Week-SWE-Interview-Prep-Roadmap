"use client";

import { DSA_GUIDES } from "@/data/dsa-guides";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DsaLessonContent } from "@/components/dsa/dsa-lesson-content";

interface DsaGuideDialogProps {
  week: string | null;
  onClose: () => void;
}

export function DsaGuideDialog({ week, onClose }: DsaGuideDialogProps) {
  const guide = week ? DSA_GUIDES[week] : null;

  return (
    <Dialog open={Boolean(guide)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl max-h-[90vh]">
        {guide && (
          <>
            <DialogHeader>
              <Badge
                variant="gold"
                className="uppercase tracking-wider text-[11px] px-2.5 py-0.5 mb-1"
              >
                WEEK {guide.week} · DSA DEEP DIVE &amp; ANIMATION
              </Badge>
              <DialogTitle>{guide.title}</DialogTitle>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {guide.summary}
              </p>
            </DialogHeader>

            <div className="p-5 overflow-y-auto">
              <DsaLessonContent guide={guide} />
            </div>

            <DialogFooter className="justify-end">
              <Button onClick={onClose}>ปิดหน้าต่าง</Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
