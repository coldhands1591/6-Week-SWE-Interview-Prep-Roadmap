"use client";

import {
  AlertTriangle,
  Cpu,
  GitCompareArrows,
  Server,
  ShieldCheck,
} from "lucide-react";
import { SD_CASES, type SdCaseGuide, type SdCaseId } from "@/data/system-design-guides";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SdDiagramVisualizer } from "@/components/system-design/sd-diagram-visualizer";
import { cn } from "@/lib/utils";

export function SdCaseContent({ guide }: { guide: SdCaseGuide }) {
  return (
    <div className="space-y-6">
      {/* Interactive Architecture Flow Diagram */}
      <SdDiagramVisualizer
        key={guide.id}
        caseId={guide.id}
        title={guide.diagramTitle}
        subtitle={guide.diagramSubtitle}
      />

      {/* Functional & Non-Functional Requirements + APIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold">
            <Server className="size-4" />
            <span>1. Functional &amp; Non-Functional Requirements</span>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-zinc-300">Functional:</p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-zinc-300">
              {guide.functionalReqs.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-2 pt-2 border-t border-border">
            <p className="text-xs font-semibold text-zinc-300">Non-Functional:</p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-zinc-300">
              {guide.nonFunctionalReqs.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </Card>

        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold">
            <Cpu className="size-4" />
            <span>2. Core APIs &amp; Deep Dive Key Points</span>
          </div>
          <div className="rounded-xl bg-surface-950 border border-border p-3 space-y-1.5 font-mono text-xs text-amber-200/90 overflow-x-auto">
            {guide.apis.map((api) => (
              <div key={api}>{api}</div>
            ))}
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-zinc-300 pt-1">
            {guide.deepDivePoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Trade-offs Table */}
      <Card className="p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold">
          <GitCompareArrows className="size-4" />
          <span>3. Senior Trade-offs (เปรียบเทียบทางเลือก A vs B)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {guide.tradeoffs.map((t) => (
            <div
              key={t.topic}
              className="rounded-xl bg-secondary/50 border border-border p-4 space-y-2.5"
            >
              <h4 className="font-bold text-sm text-white">{t.topic}</h4>
              <div className="space-y-1.5 text-xs text-zinc-300">
                <p>
                  <Badge variant="secondary" className="mr-1.5 text-[10px]">
                    Option A
                  </Badge>
                  {t.optionA}
                </p>
                <p>
                  <Badge variant="secondary" className="mr-1.5 text-[10px]">
                    Option B
                  </Badge>
                  {t.optionB}
                </p>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-950/25 border border-emerald-500/30 text-xs text-emerald-200 flex items-start gap-2">
                <ShieldCheck className="size-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{t.verdict}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Failure Modes */}
      <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-2">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-rose-300 font-semibold">
          <AlertTriangle className="size-4" />
          <span>4. Failure Modes &amp; สิ่งที่ผู้สัมภาษณ์ชอบถามจี้</span>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-rose-100/90">
          {guide.failureModes.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SdStudyHub({
  selectedCaseId,
  onSelectCase,
}: {
  selectedCaseId: SdCaseId;
  onSelectCase: (id: SdCaseId) => void;
}) {
  const guide = SD_CASES.find((c) => c.id === selectedCaseId) ?? SD_CASES[0];

  return (
    <div className="space-y-6">
      {/* Case Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {SD_CASES.map((item) => {
          const isSelected = item.id === guide.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectCase(item.id)}
              className={cn(
                "shrink-0 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all flex items-center gap-2 cursor-pointer",
                isSelected
                  ? "bg-primary text-primary-foreground border-primary font-bold shadow-lg"
                  : "bg-card hover:bg-secondary text-zinc-300 border-border"
              )}
            >
              <span className="font-mono text-xs opacity-80">
                {item.weekBadge.split(" · ")[0]}
              </span>
              <span>{item.shortName}</span>
            </button>
          );
        })}
      </div>

      {/* Header Banner */}
      <Card className="p-5 sm:p-6">
        <Badge variant="gold" className="mb-1.5">
          {guide.weekBadge}
        </Badge>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          {guide.title}
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          {guide.summary}
        </p>
      </Card>

      <SdCaseContent guide={guide} />
    </div>
  );
}
