"use client";

import { SD_CASES, type SdCaseId } from "@/data/system-design-guides";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SdCaseContent } from "@/components/system-design/sd-study-hub";

interface SdGuideDialogProps {
  caseId: SdCaseId | null;
  onClose: () => void;
}

export function SdGuideDialog({ caseId, onClose }: SdGuideDialogProps) {
  const guide = caseId ? SD_CASES.find((c) => c.id === caseId) ?? null : null;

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
                {guide.weekBadge} · ARCHITECTURE &amp; TRADE-OFFS
              </Badge>
              <DialogTitle>{guide.title}</DialogTitle>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {guide.summary}
              </p>
            </DialogHeader>

            <div className="p-5 overflow-y-auto">
              <SdCaseContent guide={guide} />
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
