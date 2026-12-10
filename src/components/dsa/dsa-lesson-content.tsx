"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Check,
  Code2,
  Copy,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import type { WeekDsaGuide } from "@/data/dsa-guides";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { DsaVisualizer } from "@/components/dsa/dsa-visualizer";

function CodeTemplateBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures in restricted environments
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

export function DsaLessonContent({ guide }: { guide: WeekDsaGuide }) {
  return (
    <div className="space-y-6">
      {/* Interactive Animation */}
      <DsaVisualizer
        key={guide.visualizerType}
        type={guide.visualizerType}
        title={guide.visualizerTitle}
        subtitle={guide.visualizerSubtitle}
      />

      {/* Pattern Deep-Dive Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {guide.patterns.map((pattern) => (
          <Card
            key={pattern.id}
            className="p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {pattern.name}
                </h3>
                <p className="text-xs sm:text-sm text-gold mt-0.5">
                  {pattern.tagline}
                </p>
              </div>

              {/* Complexity Badges */}
              <div className="flex flex-wrap gap-2">
                {pattern.complexity.bruteForce !== "—" && (
                  <Badge variant="destructive" className="text-[11px]">
                    Brute Force: {pattern.complexity.bruteForce}
                  </Badge>
                )}
                <Badge variant="success" className="text-[11px]">
                  Optimized: {pattern.complexity.optimized}
                </Badge>
                <Badge variant="secondary" className="text-[11px]">
                  Space: {pattern.complexity.space}
                </Badge>
              </div>

              {/* Intuition */}
              <div className="p-3.5 rounded-xl bg-secondary/50 border border-border text-xs sm:text-sm text-zinc-200 leading-relaxed">
                <div className="flex items-center gap-1.5 font-semibold text-gold mb-1">
                  <Lightbulb className="size-4" />
                  <span>แนวคิดหลัก (Intuition)</span>
                </div>
                <p>{pattern.intuition}</p>
              </div>

              {/* When to use */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300 uppercase font-mono tracking-wider">
                  <Sparkles className="size-3.5 text-gold" />
                  <span>สังเกตจากโจทย์ยังไง (When to Use)</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-zinc-300">
                  {pattern.whenToUse.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Template Code */}
              <CodeTemplateBlock code={pattern.templateCode} />
            </div>

            {/* Common Pitfalls */}
            <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/30 text-xs text-rose-200/90 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-rose-300">
                <AlertTriangle className="size-3.5" />
                <span>ข้อควรระวังตอนสัมภาษณ์</span>
              </div>
              <ul className="list-disc pl-4 space-y-1">
                {pattern.pitfalls.map((pitfall) => (
                  <li key={pitfall}>{pitfall}</li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
