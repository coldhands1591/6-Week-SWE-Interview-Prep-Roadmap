"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Check,
  Code2,
  Copy,
  Lightbulb,
  Sparkles,
  Trophy,
} from "lucide-react";
import { BONUS_DSA_PATTERNS } from "@/data/dsa-bonus";
import { DSA_GUIDES, DSA_GUIDE_LIST } from "@/data/dsa-guides";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { BonusDsaVisualizer } from "@/components/dsa/bonus-dsa-visualizer";
import { DsaLessonContent } from "@/components/dsa/dsa-lesson-content";
import { TaskLinks } from "@/components/roadmap/task-links";
import { cn } from "@/lib/utils";

interface DsaStudyHubProps {
  selectedWeek: string;
  onSelectWeek: (week: string) => void;
}

function BonusCodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="rounded-xl bg-surface-950 border border-border overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-border bg-secondary/40">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
          <Code2 className="size-3.5 text-gold" />
          TypeScript Template
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 hover:text-gold transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto text-xs font-mono text-zinc-200 leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function DsaStudyHub({ selectedWeek, onSelectWeek }: DsaStudyHubProps) {
  const [section, setSection] = useState<"core" | "bonus">("core");
  const [selectedBonusId, setSelectedBonusId] = useState(
    BONUS_DSA_PATTERNS[0].id
  );

  const guide = DSA_GUIDES[selectedWeek] ?? DSA_GUIDE_LIST[0];
  const bonusPattern =
    BONUS_DSA_PATTERNS.find((p) => p.id === selectedBonusId) ??
    BONUS_DSA_PATTERNS[0];

  return (
    <div className="space-y-6">
      {/* Mode Switcher: 6-Week Core vs Senior Bonus Pack */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex bg-surface-950 p-1 rounded-xl border border-border">
          <button
            type="button"
            onClick={() => setSection("core")}
            className={cn(
              "px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer",
              section === "core"
                ? "bg-secondary text-white shadow"
                : "text-muted-foreground hover:text-white"
            )}
          >
            Core 6 สัปดาห์ (12 Patterns)
          </button>
          <button
            type="button"
            onClick={() => setSection("bonus")}
            className={cn(
              "px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all inline-flex items-center gap-1.5 cursor-pointer",
              section === "bonus"
                ? "bg-gold-dim text-gold shadow border border-gold-border/60"
                : "text-muted-foreground hover:text-white"
            )}
          >
            <Trophy className="size-3.5" />
            Senior / Big Tech Bonus (5 Patterns)
          </button>
        </div>

        <span className="text-xs text-muted-foreground">
          รวมทั้งหมด 17 Patterns พร้อม Interactive Animations
        </span>
      </div>

      {section === "core" ? (
        <>
          {/* Week Selector Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {DSA_GUIDE_LIST.map((item) => {
              const isSelected = item.week === guide.week;
              return (
                <button
                  key={item.week}
                  type="button"
                  onClick={() => onSelectWeek(item.week)}
                  className={cn(
                    "shrink-0 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all flex items-center gap-2 cursor-pointer",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary font-bold shadow-lg"
                      : "bg-card hover:bg-secondary text-zinc-300 border-border"
                  )}
                >
                  <span className="font-mono">WEEK {item.week}</span>
                  <span
                    className={cn(
                      "text-xs truncate max-w-[160px]",
                      isSelected
                        ? "text-zinc-900/80"
                        : "text-muted-foreground"
                    )}
                  >
                    {item.patterns.map((p) => p.name.split(" ")[0]).join(" & ")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Topic Header Banner */}
          <Card className="p-5 sm:p-6">
            <span className="font-mono text-xs uppercase tracking-wider text-gold">
              WEEK {guide.week} · ALGORITHMS &amp; PATTERNS
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
              {guide.title}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              {guide.summary}
            </p>
          </Card>

          <DsaLessonContent guide={guide} />
        </>
      ) : (
        <>
          {/* Bonus Pattern Selector Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {BONUS_DSA_PATTERNS.map((item) => {
              const isSelected = item.id === bonusPattern.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedBonusId(item.id)}
                  className={cn(
                    "shrink-0 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all flex items-center gap-2 cursor-pointer",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary font-bold shadow-lg"
                      : "bg-card hover:bg-secondary text-zinc-300 border-border"
                  )}
                >
                  <span>{item.name.split(" (")[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Visualizer */}
          <BonusDsaVisualizer
            key={bonusPattern.visualizerType}
            type={bonusPattern.visualizerType}
            title={bonusPattern.visualizerTitle}
            subtitle={bonusPattern.visualizerSubtitle}
          />

          {/* Detailed Bonus Card */}
          <Card className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <Badge variant="gold" className="mb-1.5">
                  {bonusPattern.badge}
                </Badge>
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  {bonusPattern.name}
                </h2>
                <p className="text-xs sm:text-sm text-gold mt-0.5">
                  {bonusPattern.tagline}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="destructive" className="text-[11px]">
                  Brute Force: {bonusPattern.complexity.bruteForce}
                </Badge>
                <Badge variant="success" className="text-[11px]">
                  Optimized: {bonusPattern.complexity.optimized}
                </Badge>
                <Badge variant="secondary" className="text-[11px]">
                  Space: {bonusPattern.complexity.space}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-secondary/50 border border-border text-xs sm:text-sm text-zinc-200 leading-relaxed">
                  <div className="flex items-center gap-1.5 font-semibold text-gold mb-1">
                    <Lightbulb className="size-4" />
                    <span>แนวคิดหลัก (Intuition)</span>
                  </div>
                  <p>{bonusPattern.intuition}</p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300 uppercase font-mono tracking-wider">
                    <Sparkles className="size-3.5 text-gold" />
                    <span>สังเกตจากโจทย์ยังไง (When to Use)</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-zinc-300">
                    {bonusPattern.whenToUse.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-300">
                    โจทย์แนะนำบน LeetCode
                  </span>
                  <TaskLinks links={bonusPattern.practiceLinks} />
                </div>

                <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/30 text-xs text-rose-200/90 space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold text-rose-300">
                    <AlertTriangle className="size-3.5" />
                    <span>ข้อควรระวังตอนสัมภาษณ์</span>
                  </div>
                  <ul className="list-disc pl-4 space-y-1">
                    {bonusPattern.pitfalls.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <BonusCodeBlock code={bonusPattern.templateCode} />
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
