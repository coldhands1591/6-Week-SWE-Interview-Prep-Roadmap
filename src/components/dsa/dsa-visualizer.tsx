"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import type { WeekDsaGuide } from "@/data/dsa-guides";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* ============================================================================
 * 1. WEEK 01: TWO POINTERS VISUALIZER (Target = 9 on [1, 2, 4, 6, 7, 11])
 * ==========================================================================*/
const TP_ARRAY = [1, 2, 4, 6, 7, 11];
const TP_TARGET = 9;
const TP_STEPS = [
  {
    left: 0,
    right: 5,
    found: false,
    note: "เริ่มต้นวาง L ที่ index 0 (ค่า 1) และ R ที่ index 5 (ค่า 11) -> ผลรวม = 12 ซึ่งมากกว่า 9",
  },
  {
    left: 0,
    right: 4,
    found: false,
    note: "ผลรวมมากไปจึงขยับ R ลงมาที่ index 4 (ค่า 7) -> 1 + 7 = 8 ซึ่งน้อยกว่า 9",
  },
  {
    left: 1,
    right: 4,
    found: true,
    note: "ผลรวมน้อยไปจึงขยับ L ขึ้นมาที่ index 1 (ค่า 2) -> 2 + 7 = 9 ตรงกับ Target พอดี! ใช้เวลา O(n), Space O(1)",
  },
];

function TwoPointersVisual({ stepIdx }: { stepIdx: number }) {
  const step = TP_STEPS[stepIdx];
  const sum = TP_ARRAY[step.left] + TP_ARRAY[step.right];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-muted-foreground">
          Sorted Array · Target ={" "}
          <strong className="text-gold">{TP_TARGET}</strong>
        </span>
        <Badge variant={step.found ? "success" : "gold"}>
          nums[L] + nums[R] = {TP_ARRAY[step.left]} + {TP_ARRAY[step.right]} ={" "}
          {sum}
        </Badge>
      </div>

      <div className="flex items-center justify-center gap-2 sm:gap-3 py-4 overflow-x-auto">
        {TP_ARRAY.map((val, idx) => {
          const isLeft = idx === step.left;
          const isRight = idx === step.right;
          const isEliminated = idx < step.left || idx > step.right;

          return (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <div className="h-5 flex items-center justify-center">
                {isLeft && (
                  <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40">
                    L
                  </span>
                )}
                {isRight && (
                  <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-gold border border-gold-border">
                    R
                  </span>
                )}
              </div>

              <div
                className={cn(
                  "size-12 sm:size-14 rounded-xl border flex items-center justify-center font-mono text-base sm:text-lg font-bold transition-all duration-300",
                  step.found && (isLeft || isRight)
                    ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 scale-105 shadow-lg shadow-emerald-500/10"
                    : isLeft
                      ? "bg-sky-500/15 border-sky-400 text-sky-200 scale-105"
                      : isRight
                        ? "bg-gold-dim border-gold text-gold scale-105"
                        : isEliminated
                          ? "bg-surface-950/40 border-border/40 text-zinc-600 opacity-45"
                          : "bg-secondary border-border text-zinc-200"
                )}
              >
                {val}
              </div>

              <span className="font-mono text-[10px] text-zinc-500">
                [{idx}]
              </span>
            </div>
          );
        })}
      </div>

      <p className="text-xs sm:text-sm text-zinc-200 bg-surface-950/80 border border-border rounded-xl p-3">
        {step.note}
      </p>
    </div>
  );
}

/* ============================================================================
 * 2. WEEK 02: SLIDING WINDOW VISUALIZER ("abcabcb")
 * ==========================================================================*/
const SW_CHARS = ["a", "b", "c", "a", "b", "d", "b"];
const SW_STEPS = [
  {
    left: 0,
    right: 0,
    conflict: -1,
    best: 1,
    note: 'รับ "a" เข้าหน้าต่าง [0..0] -> Set = {a}, ความยาว = 1 (Best = 1)',
  },
  {
    left: 0,
    right: 1,
    conflict: -1,
    best: 2,
    note: 'ขยาย R รับ "b" -> ไม่ซ้ำ! หน้าต่าง [0..1] = "ab", ความยาว = 2 (Best = 2)',
  },
  {
    left: 0,
    right: 2,
    conflict: -1,
    best: 3,
    note: 'ขยาย R รับ "c" -> ไม่ซ้ำ! หน้าต่าง [0..2] = "abc", ความยาว = 3 (Best = 3)',
  },
  {
    left: 0,
    right: 3,
    conflict: 3,
    best: 3,
    note: 'ขยาย R เจอ "a" ซ้ำกับตัวที่อยู่ใน Set! ต้องหดขอบซ้าย L เพื่อดีด "a" ตัวเก่าออก',
  },
  {
    left: 1,
    right: 3,
    conflict: -1,
    best: 3,
    note: 'เลื่อน L มาที่ 1 -> ดีด "a" ออกแล้วรับ "a" ใหม่ หน้าต่าง [1..3] = "bca" (ความยาว = 3)',
  },
  {
    left: 2,
    right: 4,
    conflict: -1,
    best: 3,
    note: 'ขยาย R เจอ "b" ซ้ำ -> เลื่อน L ข้าม "b" มาที่ 2 หน้าต่าง [2..4] = "cab" (ความยาว = 3)',
  },
  {
    left: 2,
    right: 5,
    conflict: -1,
    best: 4,
    note: 'ขยาย R รับ "d" -> ไม่ซ้ำ! หน้าต่าง [2..5] = "cabd" ความยาวทำลายสถิติใหม่ = 4!',
  },
];

function SlidingWindowVisual({ stepIdx }: { stepIdx: number }) {
  const step = SW_STEPS[stepIdx];
  const currentWindow = SW_CHARS.slice(step.left, step.right + 1);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-muted-foreground">
          Window ={" "}
          <strong className="text-white">
            &ldquo;{currentWindow.join("")}&rdquo;
          </strong>
        </span>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">
            Len: {step.right - step.left + 1}
          </Badge>
          <Badge variant="gold">Max Len: {step.best}</Badge>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 py-4 overflow-x-auto">
        {SW_CHARS.map((ch, idx) => {
          const inWindow = idx >= step.left && idx <= step.right;
          const isConflict = idx === step.conflict;
          const isLeft = idx === step.left;
          const isRight = idx === step.right;

          return (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <div className="h-5 flex items-center gap-1">
                {isLeft && (
                  <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300">
                    L
                  </span>
                )}
                {isRight && (
                  <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-gold-dim text-gold">
                    R
                  </span>
                )}
              </div>
              <div
                className={cn(
                  "size-11 sm:size-12 rounded-xl border flex items-center justify-center font-mono text-base font-bold transition-all duration-300",
                  isConflict
                    ? "bg-rose-500/20 border-rose-400 text-rose-300 scale-105"
                    : inWindow
                      ? "bg-gold-dim/60 border-gold text-amber-100 scale-105 shadow-md shadow-amber-500/10"
                      : "bg-surface-950/60 border-border/50 text-zinc-500 opacity-50"
                )}
              >
                {ch}
              </div>
              <span className="font-mono text-[10px] text-zinc-500">
                [{idx}]
              </span>
            </div>
          );
        })}
      </div>

      <p className="text-xs sm:text-sm text-zinc-200 bg-surface-950/80 border border-border rounded-xl p-3">
        {step.note}
      </p>
    </div>
  );
}

/* ============================================================================
 * 3. WEEK 03: BINARY SEARCH VISUALIZER (Target = 23)
 * ==========================================================================*/
const BS_ARRAY = [2, 5, 8, 12, 16, 23, 38, 56, 72];
const BS_TARGET = 23;
const BS_STEPS = [
  {
    low: 0,
    high: 8,
    mid: 4,
    found: false,
    note: "รอบที่ 1: low=0, high=8 -> mid=4 (ค่า 16) ซึ่งน้อยกว่า 23 จึงตัดครึ่งซ้าย [0..4] ทิ้งทั้งหมด!",
  },
  {
    low: 5,
    high: 8,
    mid: 6,
    found: false,
    note: "รอบที่ 2: low=5, high=8 -> mid=6 (ค่า 38) ซึ่งมากกว่า 23 จึงตัดครึ่งขวา [6..8] ทิ้ง!",
  },
  {
    low: 5,
    high: 5,
    mid: 5,
    found: true,
    note: "รอบที่ 3: low=5, high=5 -> mid=5 (ค่า 23) เจอ Target แล้ว! ค้นหา 9 ตัวใช้แค่ 3 ก้าว (O(log n))",
  },
];

function BinarySearchVisual({ stepIdx }: { stepIdx: number }) {
  const step = BS_STEPS[stepIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-muted-foreground">
          Target = <strong className="text-gold">{BS_TARGET}</strong>
        </span>
        <Badge variant={step.found ? "success" : "gold"}>
          low={step.low} · mid={step.mid} (val={BS_ARRAY[step.mid]}) · high=
          {step.high}
        </Badge>
      </div>

      <div className="flex items-center justify-center gap-1.5 sm:gap-2 py-4 overflow-x-auto">
        {BS_ARRAY.map((val, idx) => {
          const inRange = idx >= step.low && idx <= step.high;
          const isMid = idx === step.mid;

          return (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <div className="h-5 flex items-center justify-center">
                {isMid ? (
                  <span
                    className={cn(
                      "font-mono text-[10px] font-bold px-1.5 py-0.5 rounded",
                      step.found
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-gold-dim text-gold"
                    )}
                  >
                    MID
                  </span>
                ) : idx === step.low ? (
                  <span className="font-mono text-[10px] text-sky-400">
                    low
                  </span>
                ) : idx === step.high ? (
                  <span className="font-mono text-[10px] text-violet-400">
                    high
                  </span>
                ) : null}
              </div>

              <div
                className={cn(
                  "size-10 sm:size-12 rounded-xl border flex items-center justify-center font-mono text-sm sm:text-base font-bold transition-all duration-300",
                  isMid && step.found
                    ? "bg-emerald-500/25 border-emerald-400 text-emerald-300 scale-110"
                    : isMid
                      ? "bg-gold-dim border-gold text-gold scale-105"
                      : inRange
                        ? "bg-secondary border-zinc-600 text-zinc-100"
                        : "bg-surface-950/30 border-border/30 text-zinc-600 opacity-35"
                )}
              >
                {val}
              </div>

              <span className="font-mono text-[10px] text-zinc-500">
                [{idx}]
              </span>
            </div>
          );
        })}
      </div>

      <p className="text-xs sm:text-sm text-zinc-200 bg-surface-950/80 border border-border rounded-xl p-3">
        {step.note}
      </p>
    </div>
  );
}

/* ============================================================================
 * 4. WEEK 04: BINARY TREE BFS vs DFS VISUALIZER (SVG)
 * ==========================================================================*/
const TREE_NODES = [
  { id: 1, val: 1, x: 180, y: 32 },
  { id: 2, val: 2, x: 95, y: 100 },
  { id: 3, val: 3, x: 265, y: 100 },
  { id: 4, val: 4, x: 50, y: 168 },
  { id: 5, val: 5, x: 140, y: 168 },
  { id: 6, val: 6, x: 220, y: 168 },
  { id: 7, val: 7, x: 310, y: 168 },
];

const TREE_EDGES: [number, number][] = [
  [1, 2],
  [1, 3],
  [2, 4],
  [2, 5],
  [3, 6],
  [3, 7],
];

const BFS_ORDER = [1, 2, 3, 4, 5, 6, 7];
const DFS_ORDER = [1, 2, 4, 5, 3, 6, 7];

function TreeTraversalVisual({
  stepIdx,
  mode,
  onChangeMode,
}: {
  stepIdx: number;
  mode: "bfs" | "dfs";
  onChangeMode: (m: "bfs" | "dfs") => void;
}) {
  const order = mode === "bfs" ? BFS_ORDER : DFS_ORDER;
  const visited = order.slice(0, stepIdx + 1);
  const current = order[stepIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex bg-surface-950 p-1 rounded-lg border border-border">
          <button
            type="button"
            onClick={() => onChangeMode("bfs")}
            className={cn(
              "px-3 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer",
              mode === "bfs"
                ? "bg-gold-dim text-gold font-semibold"
                : "text-muted-foreground hover:text-white"
            )}
          >
            BFS (Queue · ทีละชั้น)
          </button>
          <button
            type="button"
            onClick={() => onChangeMode("dfs")}
            className={cn(
              "px-3 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer",
              mode === "dfs"
                ? "bg-gold-dim text-gold font-semibold"
                : "text-muted-foreground hover:text-white"
            )}
          >
            DFS (Recursion · ลงลึก)
          </button>
        </div>

        <Badge variant="secondary">
          Order: [{visited.join(" → ")}]
        </Badge>
      </div>

      <div className="flex justify-center bg-surface-950/60 border border-border rounded-xl py-3">
        <svg viewBox="0 0 360 205" className="w-full max-w-[360px] h-auto">
          {TREE_EDGES.map(([fromId, toId]) => {
            const from = TREE_NODES.find((n) => n.id === fromId)!;
            const to = TREE_NODES.find((n) => n.id === toId)!;
            const edgeVisited =
              visited.includes(fromId) && visited.includes(toId);
            return (
              <line
                key={`${fromId}-${toId}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={edgeVisited ? "#e5b84b" : "#3f3f46"}
                strokeWidth={edgeVisited ? 2.5 : 1.5}
                className="transition-all duration-300"
              />
            );
          })}

          {TREE_NODES.map((node) => {
            const isCurrent = node.id === current;
            const isVisited = visited.includes(node.id);
            return (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isCurrent ? 21 : 18}
                  fill={
                    isCurrent
                      ? "#e5b84b"
                      : isVisited
                        ? "#064e3b"
                        : "#1c1c21"
                  }
                  stroke={
                    isCurrent
                      ? "#fde68a"
                      : isVisited
                        ? "#34d399"
                        : "#52525b"
                  }
                  strokeWidth={2}
                  className="transition-all duration-300"
                />
                <text
                  x={node.x}
                  y={node.y + 5}
                  textAnchor="middle"
                  className="font-mono text-sm font-bold"
                  fill={
                    isCurrent
                      ? "#09090b"
                      : isVisited
                        ? "#6ee7b7"
                        : "#d4d4d8"
                  }
                >
                  {node.val}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="text-xs sm:text-sm text-zinc-200 bg-surface-950/80 border border-border rounded-xl p-3">
        {mode === "bfs"
          ? `BFS เยี่ยมชมโหนด ${current} — ใช้ Queue (FIFO) ทำให้กวาดครบทีละระดับชั้น (Level 1 -> Level 2 -> Level 3)`
          : `DFS (Pre-order) เยี่ยมชมโหนด ${current} — เจาะลงกิ่งซ้ายสุดก่อน แล้วค่อยย้อนกลับไปกิ่งขวาด้วย Call Stack`}
      </p>
    </div>
  );
}

/* ============================================================================
 * 5. WEEK 05: GRAPH GRID BFS (Number of Islands)
 * ==========================================================================*/
const ISLAND_GRID = [
  [1, 1, 0, 0, 1],
  [1, 0, 0, 1, 1],
  [0, 0, 1, 0, 0],
];

const GRID_STEPS: {
  visited: string[];
  frontier: string[];
  islands: number;
  note: string;
}[] = [
  {
    visited: ["0,0"],
    frontier: ["0,0"],
    islands: 1,
    note: "เจอแผ่นดิน (1) ที่ (0,0) -> นับเกาะที่ 1 และเริ่มปล่อยคลื่น BFS จากช่องนี้",
  },
  {
    visited: ["0,0", "0,1", "1,0"],
    frontier: ["0,1", "1,0"],
    islands: 1,
    note: "BFS ขยายไปเพื่อนบ้าน 4 ทิศที่ติดกัน -> เจอ (0,1) และ (1,0) แล้ว mark visited ทันที",
  },
  {
    visited: ["0,0", "0,1", "1,0", "0,4"],
    frontier: ["0,4"],
    islands: 2,
    note: "เกาะที่ 1 หมดแล้ว สแกนต่อจนเจอแผ่นดินใหม่ที่ (0,4) -> นับเกาะที่ 2!",
  },
  {
    visited: ["0,0", "0,1", "1,0", "0,4", "1,4"],
    frontier: ["1,4"],
    islands: 2,
    note: "ขยาย BFS จาก (0,4) ลงล่างเจอ (1,4) -> mark visited",
  },
  {
    visited: ["0,0", "0,1", "1,0", "0,4", "1,4", "1,3"],
    frontier: ["1,3"],
    islands: 2,
    note: "ขยายจาก (1,4) ไปทางซ้ายเจอ (1,3) -> เกาะที่ 2 สำรวจครบแล้ว",
  },
  {
    visited: ["0,0", "0,1", "1,0", "0,4", "1,4", "1,3", "2,2"],
    frontier: ["2,2"],
    islands: 3,
    note: "สแกนเจอแผ่นดินเดี่ยวที่ (2,2) -> นับเกาะที่ 3! จบการค้นหา: พบทั้งหมด 3 เกาะใน O(R × C)",
  },
];

function GridBfsVisual({ stepIdx }: { stepIdx: number }) {
  const step = GRID_STEPS[stepIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-muted-foreground">
          1 = แผ่นดิน (Land) · 0 = น้ำ (Water)
        </span>
        <Badge variant="gold">Islands Found: {step.islands}</Badge>
      </div>

      <div className="flex justify-center py-2">
        <div className="grid grid-cols-5 gap-2">
          {ISLAND_GRID.map((row, r) =>
            row.map((cell, c) => {
              const key = `${r},${c}`;
              const isFrontier = step.frontier.includes(key);
              const isVisited = step.visited.includes(key);
              const isLand = cell === 1;

              return (
                <div
                  key={key}
                  className={cn(
                    "size-12 sm:size-13 rounded-xl border flex flex-col items-center justify-center font-mono transition-all duration-300",
                    isFrontier
                      ? "bg-gold border-amber-200 text-zinc-950 font-bold scale-105 shadow-lg shadow-amber-500/20"
                      : isVisited
                        ? "bg-emerald-500/20 border-emerald-400/70 text-emerald-300 font-bold"
                        : isLand
                          ? "bg-secondary border-zinc-600 text-zinc-100"
                          : "bg-surface-950/70 border-border/40 text-zinc-600"
                  )}
                >
                  <span className="text-sm">{cell}</span>
                  <span className="text-[9px] opacity-70">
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
 * 6. WEEK 06: 1D DYNAMIC PROGRAMMING TABLE (Climbing Stairs n = 6)
 * ==========================================================================*/
const DP_STEPS = [
  {
    values: [1, 1, null, null, null, null, null],
    active: 1,
    sources: [] as number[],
    note: "Base Cases: dp[0] = 1, dp[1] = 1 (ขึ้นบันได 1 ขั้น มีได้ 1 วิธี)",
  },
  {
    values: [1, 1, 2, null, null, null, null],
    active: 2,
    sources: [0, 1],
    note: "dp[2] = dp[1] + dp[0] = 1 + 1 = 2 วิธี (ก้าว 1+1 หรือก้าว 2 ทีเดียว)",
  },
  {
    values: [1, 1, 2, 3, null, null, null],
    active: 3,
    sources: [1, 2],
    note: "dp[3] = dp[2] + dp[1] = 2 + 1 = 3 วิธี — ดึงค่าที่จำไว้มาบวกได้ทันที!",
  },
  {
    values: [1, 1, 2, 3, 5, null, null],
    active: 4,
    sources: [2, 3],
    note: "dp[4] = dp[3] + dp[2] = 3 + 2 = 5 วิธี",
  },
  {
    values: [1, 1, 2, 3, 5, 8, null],
    active: 5,
    sources: [3, 4],
    note: "dp[5] = dp[4] + dp[3] = 5 + 3 = 8 วิธี",
  },
  {
    values: [1, 1, 2, 3, 5, 8, 13],
    active: 6,
    sources: [4, 5],
    note: "dp[6] = dp[5] + dp[4] = 8 + 5 = 13 วิธี! คำนวณครบใน O(n) ไม่ต้องเรียก Recursion ซ้ำ O(2ⁿ)",
  },
];

function DpTableVisual({ stepIdx }: { stepIdx: number }) {
  const step = DP_STEPS[stepIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-muted-foreground">
          Transition: <strong className="text-gold">dp[i] = dp[i-1] + dp[i-2]</strong>
        </span>
        <Badge variant="gold">
          dp[{step.active}] = {step.values[step.active]}
        </Badge>
      </div>

      <div className="flex items-center justify-center gap-2 py-4 overflow-x-auto">
        {step.values.map((val, idx) => {
          const isActive = idx === step.active;
          const isSource = step.sources.includes(idx);

          return (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <div className="h-5 flex items-center justify-center">
                {isActive && (
                  <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-gold-dim text-gold">
                    dp[{idx}]
                  </span>
                )}
                {isSource && (
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300">
                    ใช้ค่านี้
                  </span>
                )}
              </div>

              <div
                className={cn(
                  "size-12 sm:size-13 rounded-xl border flex items-center justify-center font-mono text-base font-bold transition-all duration-300",
                  isActive
                    ? "bg-gold-dim border-gold text-gold scale-110 shadow-lg shadow-amber-500/15"
                    : isSource
                      ? "bg-sky-500/15 border-sky-400 text-sky-200 scale-105"
                      : val !== null
                        ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300"
                        : "bg-surface-950/60 border-border/50 text-zinc-600"
                )}
              >
                {val ?? "?"}
              </div>

              <span className="font-mono text-[10px] text-zinc-500">
                i={idx}
              </span>
            </div>
          );
        })}
      </div>

      <p className="text-xs sm:text-sm text-zinc-200 bg-surface-950/80 border border-border rounded-xl p-3">
        {step.note}
      </p>
    </div>
  );
}

/* ============================================================================
 * WRAPPER: INTERACTIVE PLAYBACK CONTROLLER
 * ==========================================================================*/
function getStepCount(type: WeekDsaGuide["visualizerType"]): number {
  switch (type) {
    case "two-pointers":
      return TP_STEPS.length;
    case "sliding-window":
      return SW_STEPS.length;
    case "binary-search":
      return BS_STEPS.length;
    case "tree-bfs":
      return BFS_ORDER.length;
    case "grid-bfs":
      return GRID_STEPS.length;
    case "dp-table":
      return DP_STEPS.length;
  }
}

export function DsaVisualizer({
  type,
  title,
  subtitle,
}: {
  type: WeekDsaGuide["visualizerType"];
  title: string;
  subtitle: string;
}) {
  const totalSteps = getStepCount(type);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [treeMode, setTreeMode] = useState<"bfs" | "dfs">("bfs");
  const safeStepIdx = Math.min(stepIdx, totalSteps - 1);

  // Reset playback when switching week/visualizer
  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(false);
  }, [type]);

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
    }, 1250);
    return () => clearInterval(timer);
  }, [isPlaying, totalSteps]);

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (stepIdx >= totalSteps - 1) {
      setStepIdx(0);
    }
    setIsPlaying(true);
  };

  return (
    <div className="rounded-2xl bg-secondary/50 border border-gold-border/60 p-4 sm:p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="gold" className="text-[10px] uppercase">
              Interactive Animation
            </Badge>
            <span className="font-mono text-xs text-muted-foreground">
              Step {safeStepIdx + 1} / {totalSteps}
            </span>
          </div>
          <h4 className="text-sm sm:text-base font-bold text-white">{title}</h4>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <Button
            variant="outline"
            size="icon"
            className="size-8"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((prev) => Math.max(0, prev - 1));
            }}
            disabled={stepIdx === 0}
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
              setStepIdx((prev) => Math.min(totalSteps - 1, prev + 1));
            }}
            disabled={stepIdx === totalSteps - 1}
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

      {/* Active Visualizer Canvas */}
      <div>
        {type === "two-pointers" && <TwoPointersVisual stepIdx={safeStepIdx} />}
        {type === "sliding-window" && (
          <SlidingWindowVisual stepIdx={safeStepIdx} />
        )}
        {type === "binary-search" && (
          <BinarySearchVisual stepIdx={safeStepIdx} />
        )}
        {type === "tree-bfs" && (
          <TreeTraversalVisual
            stepIdx={safeStepIdx}
            mode={treeMode}
            onChangeMode={(m) => {
              setTreeMode(m);
              setStepIdx(0);
              setIsPlaying(false);
            }}
          />
        )}
        {type === "grid-bfs" && <GridBfsVisual stepIdx={safeStepIdx} />}
        {type === "dp-table" && <DpTableVisual stepIdx={safeStepIdx} />}
      </div>
    </div>
  );
}
