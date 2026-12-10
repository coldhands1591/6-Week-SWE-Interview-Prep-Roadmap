"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import type { BonusDsaVisualizerType } from "@/data/dsa-bonus";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* ============================================================================
 * 1. INTERVALS VISUALIZER (Merge [[1,3], [2,6], [8,10], [9,12]])
 * ==========================================================================*/
const INT_INPUT: [number, number][] = [
  [1, 3],
  [2, 6],
  [8, 10],
  [9, 12],
];

const INT_STEPS: {
  activeIdx: number;
  merged: [number, number][];
  overlap: boolean;
  note: string;
}[] = [
  {
    activeIdx: 0,
    merged: [[1, 3]],
    overlap: false,
    note: "หลัง Sort ตาม start: ใส่ช่วงแรก [1, 3] ลงในผลลัพธ์ merged",
  },
  {
    activeIdx: 1,
    merged: [[1, 6]],
    overlap: true,
    note: "เทียบ [2, 6] กับช่วงล่าสุด [1, 3]: 2 <= 3 ซ้อนกัน! ผสานเป็น [1, max(3,6)] = [1, 6]",
  },
  {
    activeIdx: 2,
    merged: [
      [1, 6],
      [8, 10],
    ],
    overlap: false,
    note: "เทียบ [8, 10] กับ [1, 6]: 8 > 6 ไม่ซ้อนกัน -> เพิ่ม [8, 10] เป็นช่วงใหม่",
  },
  {
    activeIdx: 3,
    merged: [
      [1, 6],
      [8, 12],
    ],
    overlap: true,
    note: "เทียบ [9, 12] กับ [8, 10]: 9 <= 10 ซ้อนกัน! ผสานเป็น [8, 12] -> จบได้ผลลัพธ์ [[1,6], [8,12]]",
  },
];

function IntervalsVisual({ stepIdx }: { stepIdx: number }) {
  const step = INT_STEPS[stepIdx];
  const scale = (v: number) => `${(v / 13) * 100}%`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-muted-foreground">Sorted Input Timeline (0..12)</span>
        <Badge variant={step.overlap ? "gold" : "success"}>
          Merged: [{step.merged.map(([s, e]) => `[${s},${e}]`).join(", ")}]
        </Badge>
      </div>

      <div className="space-y-2.5 bg-surface-950/70 border border-border rounded-xl p-4">
        <div className="space-y-1.5">
          {INT_INPUT.map(([s, e], idx) => {
            const isActive = idx === step.activeIdx;
            const isDone = idx < step.activeIdx;
            return (
              <div key={idx} className="relative h-7 rounded bg-secondary/40">
                <div
                  style={{ left: scale(s), width: scale(e - s) }}
                  className={cn(
                    "absolute top-0.5 bottom-0.5 rounded-md border flex items-center justify-center font-mono text-[11px] font-bold transition-all duration-300",
                    isActive
                      ? "bg-gold-dim border-gold text-gold shadow-md"
                      : isDone
                        ? "bg-zinc-800/70 border-zinc-700 text-zinc-400"
                        : "bg-secondary border-border text-zinc-300"
                  )}
                >
                  [{s}, {e}]
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-2 border-t border-border">
          <span className="block font-mono text-[10px] uppercase tracking-wider text-emerald-400 mb-1.5">
            Merged Output
          </span>
          <div className="relative h-8 rounded bg-emerald-950/20 border border-emerald-500/20">
            {step.merged.map(([s, e], i) => (
              <div
                key={i}
                style={{ left: scale(s), width: scale(e - s) }}
                className="absolute top-1 bottom-1 rounded-md bg-emerald-500/25 border border-emerald-400 text-emerald-200 flex items-center justify-center font-mono text-xs font-bold transition-all duration-300"
              >
                [{s}, {e}]
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-zinc-200 bg-surface-950/80 border border-border rounded-xl p-3">
        {step.note}
      </p>
    </div>
  );
}

/* ============================================================================
 * 2. UNION-FIND (DSU) VISUALIZER
 * ==========================================================================*/
const UF_STEPS = [
  {
    parents: [0, 1, 2, 3, 4],
    groups: [0, 1, 2, 3, 4],
    edge: "เริ่มต้น",
    components: 5,
    cycle: false,
    note: "เริ่มต้น 5 โหนด (0..4) แต่ละโหนดเป็น Root ของตัวเอง -> Components = 5",
  },
  {
    parents: [0, 0, 2, 3, 4],
    groups: [0, 0, 2, 3, 4],
    edge: "union(0, 1)",
    components: 4,
    cycle: false,
    note: "union(0, 1): รวมโหนด 1 เข้ากลุ่ม Root 0 -> Components ลดเหลือ 4",
  },
  {
    parents: [0, 0, 0, 3, 4],
    groups: [0, 0, 0, 3, 4],
    edge: "union(1, 2)",
    components: 3,
    cycle: false,
    note: "union(1, 2): find(1)=0, find(2)=2 -> รวมเข้า Root 0 ด้วยกัน -> Components เหลือ 3",
  },
  {
    parents: [0, 0, 0, 3, 3],
    groups: [0, 0, 0, 3, 3],
    edge: "union(3, 4)",
    components: 2,
    cycle: false,
    note: "union(3, 4): รวมโหนด 4 เข้ากลุ่ม Root 3 -> เหลือ 2 กลุ่มใหญ่ ({0,1,2} และ {3,4})",
  },
  {
    parents: [0, 0, 0, 3, 3],
    groups: [0, 0, 0, 3, 3],
    edge: "union(0, 2)",
    components: 2,
    cycle: true,
    note: "union(0, 2): find(0) === find(2) === 0! อยู่กลุ่มเดียวกันอยู่แล้ว -> ตรวจพบ Cycle ทันที!",
  },
];

const GROUP_COLORS: Record<number, string> = {
  0: "bg-gold-dim border-gold text-gold",
  1: "bg-sky-500/15 border-sky-400 text-sky-300",
  2: "bg-violet-500/15 border-violet-400 text-violet-300",
  3: "bg-emerald-500/20 border-emerald-400 text-emerald-300",
  4: "bg-rose-500/15 border-rose-400 text-rose-300",
};

function UnionFindVisual({ stepIdx }: { stepIdx: number }) {
  const step = UF_STEPS[stepIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <Badge variant={step.cycle ? "destructive" : "gold"}>
          Op: {step.edge}
        </Badge>
        <Badge variant="secondary">Components: {step.components}</Badge>
      </div>

      <div className="flex items-center justify-center gap-3 py-4 overflow-x-auto">
        {step.parents.map((p, node) => (
          <div key={node} className="flex flex-col items-center gap-1.5">
            <div
              className={cn(
                "size-12 sm:size-14 rounded-2xl border-2 flex flex-col items-center justify-center font-mono font-bold transition-all duration-300",
                GROUP_COLORS[step.groups[node]]
              )}
            >
              <span className="text-base">{node}</span>
            </div>
            <span className="font-mono text-[10px] text-muted-foreground">
              root={p}
            </span>
          </div>
        ))}
      </div>

      <p className="text-xs sm:text-sm text-zinc-200 bg-surface-950/80 border border-border rounded-xl p-3">
        {step.note}
      </p>
    </div>
  );
}

/* ============================================================================
 * 3. TRIE (PREFIX TREE) VISUALIZER (SVG)
 * ==========================================================================*/
const TRIE_NODES = [
  { id: "root", label: "∅", x: 180, y: 26, isEnd: false },
  { id: "a", label: "a", x: 180, y: 82, isEnd: false },
  { id: "p", label: "p", x: 180, y: 138, isEnd: false },
  { id: "p2", label: "p", x: 115, y: 192, isEnd: true },
  { id: "t", label: "t", x: 245, y: 192, isEnd: true },
];

const TRIE_EDGES: [string, string][] = [
  ["root", "a"],
  ["a", "p"],
  ["p", "p2"],
  ["p", "t"],
];

const TRIE_STEPS = [
  {
    activePath: ["root", "a", "p", "p2"],
    current: "p2",
    note: 'insert("app"): สร้างเส้นทาง root -> a -> p -> p และติดธง isEnd=true ที่ p ตัวสุดท้าย',
  },
  {
    activePath: ["root", "a", "p", "t"],
    current: "t",
    note: 'insert("apt"): แชร์กิ่ง a -> p ร่วมกับ "app" แล้วแตกเฉพาะกิ่ง t (isEnd=true) ประหยัดพื้นที่มาก!',
  },
  {
    activePath: ["root", "a", "p"],
    current: "p",
    note: 'startsWith("ap"): เดิน root -> a -> p เจอครบทุกตัวอักษรใน O(2) -> return true!',
  },
  {
    activePath: ["root", "a", "p"],
    current: "p",
    note: 'search("ap"): เดินถึง p แต่ isEnd === false -> return false (เป็นแค่ Prefix ยังไม่ใช่คำเต็ม)',
  },
];

function TrieVisual({ stepIdx }: { stepIdx: number }) {
  const step = TRIE_STEPS[stepIdx];

  return (
    <div className="space-y-4">
      <div className="flex justify-center bg-surface-950/60 border border-border rounded-xl py-3">
        <svg viewBox="0 0 360 225" className="w-full max-w-[360px] h-auto">
          {TRIE_EDGES.map(([u, v]) => {
            const from = TRIE_NODES.find((n) => n.id === u)!;
            const to = TRIE_NODES.find((n) => n.id === v)!;
            const onPath =
              step.activePath.includes(u) && step.activePath.includes(v);
            return (
              <line
                key={`${u}-${v}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={onPath ? "#e5b84b" : "#3f3f46"}
                strokeWidth={onPath ? 2.5 : 1.5}
              />
            );
          })}

          {TRIE_NODES.map((n) => {
            const isCurr = n.id === step.current;
            const onPath = step.activePath.includes(n.id);
            return (
              <g key={n.id}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={isCurr ? 20 : 17}
                  fill={
                    isCurr ? "#e5b84b" : onPath ? "#3a3019" : "#1c1c21"
                  }
                  stroke={
                    n.isEnd
                      ? "#34d399"
                      : isCurr
                        ? "#fde68a"
                        : onPath
                          ? "#e5b84b"
                          : "#52525b"
                  }
                  strokeWidth={n.isEnd ? 3 : 2}
                />
                <text
                  x={n.x}
                  y={n.y + 5}
                  textAnchor="middle"
                  className="font-mono text-sm font-bold"
                  fill={isCurr ? "#09090b" : "#fafafa"}
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="text-xs sm:text-sm text-zinc-200 bg-surface-950/80 border border-border rounded-xl p-3">
        {step.note}
      </p>
    </div>
  );
}

/* ============================================================================
 * 4. DIJKSTRA SHORTEST PATH VISUALIZER (SVG)
 * ==========================================================================*/
const DIJ_NODES = [
  { id: "A", x: 55, y: 100 },
  { id: "B", x: 175, y: 38 },
  { id: "C", x: 175, y: 162 },
  { id: "D", x: 305, y: 100 },
];

const DIJ_EDGES = [
  { u: "A", v: "B", w: 2 },
  { u: "A", v: "C", w: 5 },
  { u: "B", v: "C", w: 1 },
  { u: "B", v: "D", w: 6 },
  { u: "C", v: "D", w: 2 },
];

const DIJ_STEPS: {
  current: string;
  settled: string[];
  dist: Record<string, string>;
  note: string;
}[] = [
  {
    current: "A",
    settled: ["A"],
    dist: { A: "0", B: "2", C: "5", D: "∞" },
    note: "เริ่มจาก A (dist=0) -> ขยายเพื่อนบ้าน: อัปเดต B=2, C=5 และใส่เข้า Min-Heap",
  },
  {
    current: "B",
    settled: ["A", "B"],
    dist: { A: "0", B: "2", C: "3", D: "8" },
    note: "ดึง B (dist=2 น้อยสุด) ออกจาก Heap -> ผ่อนคลายเส้น B->C (2+1=3 < 5!) และ B->D (2+6=8)",
  },
  {
    current: "C",
    settled: ["A", "B", "C"],
    dist: { A: "0", B: "2", C: "3", D: "5" },
    note: "ดึง C (dist=3) -> ผ่อนคลายเส้น C->D (3+2=5 < 8!) อัปเดตระยะทางสั้นสุดของ D เป็น 5",
  },
  {
    current: "D",
    settled: ["A", "B", "C", "D"],
    dist: { A: "0", B: "2", C: "3", D: "5" },
    note: "ดึง D (dist=5) -> ครบทุกโหนด! เส้นทางสั้นสุด A -> B -> C -> D ระยะรวม = 5",
  },
];

function DijkstraVisual({ stepIdx }: { stepIdx: number }) {
  const step = DIJ_STEPS[stepIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-muted-foreground">Start Node = A</span>
        <Badge variant="gold">
          dist: A={step.dist.A} · B={step.dist.B} · C={step.dist.C} · D=
          {step.dist.D}
        </Badge>
      </div>

      <div className="flex justify-center bg-surface-950/60 border border-border rounded-xl py-3">
        <svg viewBox="0 0 360 200" className="w-full max-w-[360px] h-auto">
          {DIJ_EDGES.map(({ u, v, w }) => {
            const from = DIJ_NODES.find((n) => n.id === u)!;
            const to = DIJ_NODES.find((n) => n.id === v)!;
            const mx = (from.x + to.x) / 2;
            const my = (from.y + to.y) / 2;
            const highlight = u === step.current;

            return (
              <g key={`${u}-${v}`}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={highlight ? "#e5b84b" : "#3f3f46"}
                  strokeWidth={highlight ? 2.5 : 1.5}
                />
                <rect
                  x={mx - 10}
                  y={my - 9}
                  width={20}
                  height={18}
                  rx={4}
                  fill="#141417"
                  stroke={highlight ? "#e5b84b" : "#3f3f46"}
                />
                <text
                  x={mx}
                  y={my + 4}
                  textAnchor="middle"
                  className="font-mono text-[11px]"
                  fill={highlight ? "#e5b84b" : "#a1a1aa"}
                >
                  {w}
                </text>
              </g>
            );
          })}

          {DIJ_NODES.map((n) => {
            const isCurr = n.id === step.current;
            const isSettled = step.settled.includes(n.id);
            return (
              <g key={n.id}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={22}
                  fill={
                    isCurr ? "#e5b84b" : isSettled ? "#064e3b" : "#1c1c21"
                  }
                  stroke={
                    isCurr ? "#fde68a" : isSettled ? "#34d399" : "#52525b"
                  }
                  strokeWidth={2}
                />
                <text
                  x={n.x}
                  y={n.y + 1}
                  textAnchor="middle"
                  className="font-mono text-xs font-bold"
                  fill={isCurr ? "#09090b" : "#fafafa"}
                >
                  {n.id}
                </text>
                <text
                  x={n.x}
                  y={n.y + 13}
                  textAnchor="middle"
                  className="font-mono text-[10px]"
                  fill={isCurr ? "#18181b" : "#a1a1aa"}
                >
                  d={step.dist[n.id]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="text-xs sm:text-sm text-zinc-200 bg-surface-950/80 border border-border rounded-xl p-3">
        {step.note}
      </p>
    </div>
  );
}

/* ============================================================================
 * 5. 2D DYNAMIC PROGRAMMING (Unique Paths 3x4)
 * ==========================================================================*/
const DP2D_STEPS = [
  {
    grid: [
      [1, 1, 1, 1],
      [1, null, null, null],
      [1, null, null, null],
    ],
    active: [0, 0] as [number, number],
    sources: [] as [number, number][],
    note: "Base Case: แถวบนสุดและคอลัมน์ซ้ายสุดเดินไปได้แค่ 1 วิธีทั้งหมด (เดินขวาอย่างเดียว หรือเดินลงอย่างเดียว)",
  },
  {
    grid: [
      [1, 1, 1, 1],
      [1, 2, null, null],
      [1, null, null, null],
    ],
    active: [1, 1] as [number, number],
    sources: [
      [0, 1],
      [1, 0],
    ] as [number, number][],
    note: "dp[1][1] = บน(1) + ซ้าย(1) = 2 วิธี",
  },
  {
    grid: [
      [1, 1, 1, 1],
      [1, 2, 3, 4],
      [1, null, null, null],
    ],
    active: [1, 3] as [number, number],
    sources: [
      [0, 3],
      [1, 2],
    ] as [number, number][],
    note: "เติมแถวที่ 1 จนครบ: dp[1][2] = 1+2 = 3, dp[1][3] = 1+3 = 4",
  },
  {
    grid: [
      [1, 1, 1, 1],
      [1, 2, 3, 4],
      [1, 3, 6, null],
    ],
    active: [2, 2] as [number, number],
    sources: [
      [1, 2],
      [2, 1],
    ] as [number, number][],
    note: "แถวที่ 2: dp[2][1] = 2+1 = 3, dp[2][2] = บน(3) + ซ้าย(3) = 6",
  },
  {
    grid: [
      [1, 1, 1, 1],
      [1, 2, 3, 4],
      [1, 3, 6, 10],
    ],
    active: [2, 3] as [number, number],
    sources: [
      [1, 3],
      [2, 2],
    ] as [number, number][],
    note: "คำตอบมุมขวาล่าง dp[2][3] = 4 + 6 = 10 วิธี! ใช้เวลา O(R × C)",
  },
];

function Dp2dVisual({ stepIdx }: { stepIdx: number }) {
  const step = DP2D_STEPS[stepIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-muted-foreground">
          Formula: <strong className="text-gold">dp[r][c] = dp[r-1][c] + dp[r][c-1]</strong>
        </span>
        <Badge variant="gold">Grid 3 × 4</Badge>
      </div>

      <div className="flex justify-center py-2">
        <div className="grid grid-cols-4 gap-2">
          {step.grid.map((row, r) =>
            row.map((val, c) => {
              const isActive = step.active[0] === r && step.active[1] === c;
              const isSource = step.sources.some(
                ([sr, sc]) => sr === r && sc === c
              );
              return (
                <div
                  key={`${r}-${c}`}
                  className={cn(
                    "size-12 sm:size-13 rounded-xl border flex flex-col items-center justify-center font-mono transition-all duration-300",
                    isActive
                      ? "bg-gold-dim border-gold text-gold font-bold scale-105 shadow-md"
                      : isSource
                        ? "bg-sky-500/15 border-sky-400 text-sky-200 font-bold"
                        : val !== null
                          ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-semibold"
                          : "bg-surface-950/60 border-border/50 text-zinc-600"
                  )}
                >
                  <span className="text-sm">{val ?? "?"}</span>
                  <span className="text-[9px] opacity-60">
                    {r},{c}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>

      <p className="text-xs sm:text-sm text-zinc-200 bg-surface-950/80 border border-border rounded-xl p-3">
        {step.note}
      </p>
    </div>
  );
}

/* ============================================================================
 * CONTROLLER
 * ==========================================================================*/
function getBonusStepCount(type: BonusDsaVisualizerType): number {
  switch (type) {
    case "intervals":
      return INT_STEPS.length;
    case "union-find":
      return UF_STEPS.length;
    case "trie":
      return TRIE_STEPS.length;
    case "dijkstra":
      return DIJ_STEPS.length;
    case "dp-2d":
      return DP2D_STEPS.length;
  }
}

export function BonusDsaVisualizer({
  type,
  title,
  subtitle,
}: {
  type: BonusDsaVisualizerType;
  title: string;
  subtitle: string;
}) {
  const totalSteps = getBonusStepCount(type);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const safeStepIdx = Math.min(stepIdx, totalSteps - 1);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= totalSteps - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1350);
    return () => clearInterval(timer);
  }, [isPlaying, totalSteps]);

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (safeStepIdx >= totalSteps - 1) setStepIdx(0);
    setIsPlaying(true);
  };

  return (
    <div className="rounded-2xl bg-secondary/50 border border-gold-border/60 p-4 sm:p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="gold" className="text-[10px] uppercase">
              Senior Pattern Animation
            </Badge>
            <span className="font-mono text-xs text-muted-foreground">
              Step {safeStepIdx + 1} / {totalSteps}
            </span>
          </div>
          <h4 className="text-sm sm:text-base font-bold text-white">{title}</h4>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <Button
            variant="outline"
            size="icon"
            className="size-8"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.max(0, p - 1));
            }}
            disabled={safeStepIdx === 0}
            aria-label="ขั้นตอนก่อนหน้า"
          >
            <SkipBack className="size-3.5" />
          </Button>
          <Button
            variant="default"
            size="sm"
            className="h-8 px-3 gap-1.5"
            onClick={handlePlayToggle}
          >
            {isPlaying ? (
              <>
                <Pause className="size-3.5" />
                หยุด
              </>
            ) : (
              <>
                <Play className="size-3.5" />
                เล่น
              </>
            )}
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="size-8"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.min(totalSteps - 1, p + 1));
            }}
            disabled={safeStepIdx === totalSteps - 1}
            aria-label="ขั้นตอนถัดไป"
          >
            <SkipForward className="size-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="size-8"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            aria-label="รีเซ็ต Animation"
          >
            <RotateCcw className="size-3.5" />
          </Button>
        </div>
      </div>

      <div>
        {type === "intervals" && <IntervalsVisual stepIdx={safeStepIdx} />}
        {type === "union-find" && <UnionFindVisual stepIdx={safeStepIdx} />}
        {type === "trie" && <TrieVisual stepIdx={safeStepIdx} />}
        {type === "dijkstra" && <DijkstraVisual stepIdx={safeStepIdx} />}
        {type === "dp-2d" && <Dp2dVisual stepIdx={safeStepIdx} />}
      </div>
    </div>
  );
}
