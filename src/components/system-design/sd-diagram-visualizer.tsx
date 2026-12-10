"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import type { SdCaseId } from "@/data/system-design-guides";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface DiagramNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  w?: number;
}

interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
}

interface DiagramStep {
  activeNodes: string[];
  activeEdge: [string, string] | null;
  badge: string;
  note: string;
}

interface DiagramSpec {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  steps: DiagramStep[];
}

const DIAGRAMS: Record<SdCaseId, DiagramSpec> = {
  foundations: {
    nodes: [
      { id: "client", label: "Client", sublabel: "Web / Mobile", x: 55, y: 110 },
      { id: "lb", label: "Load Balancer", sublabel: "Nginx / ALB", x: 185, y: 110 },
      { id: "app", label: "App Servers", sublabel: "Stateless API", x: 325, y: 110 },
      { id: "cache", label: "Redis Cache", sublabel: "In-Memory", x: 475, y: 42 },
      { id: "db", label: "PostgreSQL", sublabel: "Primary + Replica", x: 475, y: 112 },
      { id: "queue", label: "Message Queue", sublabel: "Kafka / SQS", x: 475, y: 182 },
    ],
    edges: [
      { from: "client", to: "lb" },
      { from: "lb", to: "app" },
      { from: "app", to: "cache" },
      { from: "app", to: "db" },
      { from: "app", to: "queue" },
    ],
    steps: [
      {
        activeNodes: ["client", "lb"],
        activeEdge: ["client", "lb"],
        badge: "Step 1 · Ingress",
        note: "Client ส่ง HTTPS Request มายัง Load Balancer เพื่อกระจายโหลดและทำ SSL Termination",
      },
      {
        activeNodes: ["lb", "app"],
        activeEdge: ["lb", "app"],
        badge: "Step 2 · Routing",
        note: "Load Balancer ส่งต่อให้ Stateless App Server เครื่องที่ว่างอยู่ (Horizontal Scaling)",
      },
      {
        activeNodes: ["app", "cache"],
        activeEdge: ["app", "cache"],
        badge: "Step 3 · Cache-Aside",
        note: "App Server เช็ก Redis Cache ก่อน ถ้า Cache Hit จะตอบกลับใน < 5ms ทันทีโดยไม่แตะ DB",
      },
      {
        activeNodes: ["app", "db"],
        activeEdge: ["app", "db"],
        badge: "Step 4 · Database",
        note: "หาก Cache Miss หรือเป็นคำสั่ง Write จะอ่าน/เขียนกับ PostgreSQL แล้วอัปเดต Cache พร้อม TTL",
      },
      {
        activeNodes: ["app", "queue"],
        activeEdge: ["app", "queue"],
        badge: "Step 5 · Async Queue",
        note: "งานที่ใช้เวลานาน (เช่น ส่งอีเมล/Analytics) โยนเข้า Message Queue ให้ Worker ทำเบื้องหลังเพื่อตอบ Client ไวที่สุด",
      },
    ],
  },

  "url-shortener": {
    nodes: [
      { id: "client", label: "Client", sublabel: "Browser", x: 55, y: 110 },
      { id: "gw", label: "API Gateway", sublabel: "Rate Limit", x: 180, y: 110 },
      { id: "svc", label: "URL Service", sublabel: "Write / Read", x: 315, y: 110 },
      { id: "kgs", label: "ID Generator", sublabel: "Base62 / KGS", x: 465, y: 40 },
      { id: "redis", label: "Redis Cache", sublabel: "Hot Short Codes", x: 465, y: 110 },
      { id: "db", label: "URL DB", sublabel: "code -> longUrl", x: 465, y: 180 },
    ],
    edges: [
      { from: "client", to: "gw" },
      { from: "gw", to: "svc" },
      { from: "svc", to: "kgs" },
      { from: "svc", to: "redis" },
      { from: "svc", to: "db" },
    ],
    steps: [
      {
        activeNodes: ["client", "gw", "svc"],
        activeEdge: ["gw", "svc"],
        badge: "Write · POST /urls",
        note: "ผู้ใช้ส่ง Long URL เข้ามาผ่าน API Gateway (ตรวจ Rate Limit) ไปยัง URL Service",
      },
      {
        activeNodes: ["svc", "kgs"],
        activeEdge: ["svc", "kgs"],
        badge: "Write · Base62 ID",
        note: "ขอ Unique ID จาก Snowflake / KGS แล้วแปลงเป็น Base62 7 หลัก (เช่น aB3x9K) รับประกันไม่ซ้ำ",
      },
      {
        activeNodes: ["svc", "db"],
        activeEdge: ["svc", "db"],
        badge: "Write · Persist",
        note: "บันทึกคู่ (aB3x9K -> https://...) ลงฐานข้อมูล (Index บน short_code) แล้วคืนลิงก์สั้นให้ผู้ใช้",
      },
      {
        activeNodes: ["client", "svc", "redis"],
        activeEdge: ["svc", "redis"],
        badge: "Read · Cache Hit",
        note: "เมื่อมีคนกด GET /aB3x9K (Read-Heavy 100:1) เช็ก Redis เจอทันที -> ตอบ 302 Redirect ใน < 20ms!",
      },
    ],
  },

  "realtime-chat": {
    nodes: [
      { id: "userA", label: "User A", sublabel: "Sender", x: 55, y: 65 },
      { id: "ws1", label: "Chat Server 1", sublabel: "WebSocket", x: 185, y: 65 },
      { id: "pubsub", label: "Redis Pub/Sub", sublabel: "Msg Broker", x: 325, y: 65 },
      { id: "ws2", label: "Chat Server 2", sublabel: "WebSocket", x: 465, y: 65 },
      { id: "msgdb", label: "Message DB", sublabel: "Persist + SeqID", x: 185, y: 170 },
      { id: "push", label: "Push Service", sublabel: "APNs / FCM", x: 465, y: 170 },
    ],
    edges: [
      { from: "userA", to: "ws1" },
      { from: "ws1", to: "msgdb" },
      { from: "ws1", to: "pubsub" },
      { from: "pubsub", to: "ws2" },
      { from: "ws2", to: "push" },
    ],
    steps: [
      {
        activeNodes: ["userA", "ws1"],
        activeEdge: ["userA", "ws1"],
        badge: "Step 1 · Send WS",
        note: "User A ส่งข้อความผ่าน Persistent WebSocket connection ไปยัง Chat Server 1 พร้อม client_msg_id",
      },
      {
        activeNodes: ["ws1", "msgdb"],
        activeEdge: ["ws1", "msgdb"],
        badge: "Step 2 · Persist",
        note: "Server 1 สร้าง Snowflake Sequence ID เพื่อจัดลำดับข้อความ แล้วบันทึกลง Message DB ก่อนตอบ ACK ให้ User A",
      },
      {
        activeNodes: ["ws1", "pubsub"],
        activeEdge: ["ws1", "pubsub"],
        badge: "Step 3 · Pub/Sub",
        note: "Server 1 Publish ข้อความเข้า Redis Pub/Sub channel ของห้องแชต เพราะ User B ต่ออยู่คนละเครื่อง",
      },
      {
        activeNodes: ["pubsub", "ws2"],
        activeEdge: ["pubsub", "ws2"],
        badge: "Step 4 · Deliver",
        note: "Chat Server 2 ที่ User B เชื่อมต่ออยู่รับ Event จาก Pub/Sub แล้วดันข้อความผ่าน WebSocket ให้ User B ทันที",
      },
      {
        activeNodes: ["ws2", "push"],
        activeEdge: ["ws2", "push"],
        badge: "Step 5 · Offline Push",
        note: "หาก Presence Service แจ้งว่า User B ออฟไลน์ จะส่งต่อให้ Push Notification Service (APNs/FCM) แจ้งเตือนแทน",
      },
    ],
  },

  "rate-limiter": {
    nodes: [
      { id: "client", label: "Client", sublabel: "Idempotency-Key", x: 55, y: 110 },
      { id: "gw", label: "API Gateway", sublabel: "Rate Limiter", x: 185, y: 110 },
      { id: "redis", label: "Redis (Lua)", sublabel: "Token Bucket", x: 185, y: 28 },
      { id: "pay", label: "Payment API", sublabel: "Check Key", x: 330, y: 110 },
      { id: "db", label: "Payments DB", sublabel: "Unique Key Lock", x: 330, y: 188 },
      { id: "psp", label: "Stripe / Bank", sublabel: "Charge Once", x: 475, y: 110 },
    ],
    edges: [
      { from: "client", to: "gw" },
      { from: "gw", to: "redis" },
      { from: "gw", to: "pay" },
      { from: "pay", to: "db" },
      { from: "pay", to: "psp" },
    ],
    steps: [
      {
        activeNodes: ["client", "gw"],
        activeEdge: ["client", "gw"],
        badge: "Step 1 · Request",
        note: "Client ยิง POST /payments พร้อม Header `Idempotency-Key: uuid-123` (เผื่อเน็ตหลุดแล้วต้อง Retry)",
      },
      {
        activeNodes: ["gw", "redis"],
        activeEdge: ["gw", "redis"],
        badge: "Step 2 · Atomic Limit",
        note: "API Gateway รัน Lua Script ใน Redis เช็ก Token Bucket แบบ Atomic (ถ้าหมดโควตา -> ตอบ 429 ทันที)",
      },
      {
        activeNodes: ["gw", "pay", "db"],
        activeEdge: ["pay", "db"],
        badge: "Step 3 · Lock Key",
        note: "Payment API พยายาม Insert `uuid-123` ลง DB (Unique Constraint) ถ้ามีอยู่แล้วให้คืนผลลัพธ์เดิม ไม่ตัดเงินซ้ำ!",
      },
      {
        activeNodes: ["pay", "psp"],
        activeEdge: ["pay", "psp"],
        badge: "Step 4 · Charge Once",
        note: "ถ้าเป็น Key ใหม่จริงจึงเรียก Payment Gateway ตัดเงิน 1 ครั้ง แล้วบันทึก Response เก็บไว้คู่กับ Key",
      },
    ],
  },
};

export function SdDiagramVisualizer({
  caseId,
  title,
  subtitle,
}: {
  caseId: SdCaseId;
  title: string;
  subtitle: string;
}) {
  const spec = DIAGRAMS[caseId];
  const totalSteps = spec.steps.length;
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const safeIdx = Math.min(stepIdx, totalSteps - 1);
  const step = spec.steps[safeIdx];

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
    }, 1500);
    return () => clearInterval(timer);
  }, [isPlaying, totalSteps]);

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (safeIdx >= totalSteps - 1) setStepIdx(0);
    setIsPlaying(true);
  };

  return (
    <div className="rounded-2xl bg-secondary/50 border border-gold-border/60 p-4 sm:p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="gold" className="text-[10px] uppercase">
              {step.badge}
            </Badge>
            <span className="font-mono text-xs text-muted-foreground">
              Step {safeIdx + 1} / {totalSteps}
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
            disabled={safeIdx === 0}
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
                เล่น Flow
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
            disabled={safeIdx === totalSteps - 1}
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
            aria-label="รีเซ็ต Diagram"
          >
            <RotateCcw className="size-3.5" />
          </Button>
        </div>
      </div>

      {/* SVG Architecture Canvas */}
      <div className="bg-surface-950/75 border border-border rounded-xl p-3 overflow-x-auto">
        <svg viewBox="0 0 540 220" className="w-full min-w-[460px] h-auto">
          <defs>
            <marker
              id="arrow-inactive"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#52525b" />
            </marker>
            <marker
              id="arrow-active"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#e5b84b" />
            </marker>
          </defs>

          {spec.edges.map((edge) => {
            const from = spec.nodes.find((n) => n.id === edge.from)!;
            const to = spec.nodes.find((n) => n.id === edge.to)!;
            const isActive =
              step.activeEdge !== null &&
              ((step.activeEdge[0] === edge.from &&
                step.activeEdge[1] === edge.to) ||
                (step.activeEdge[0] === edge.to &&
                  step.activeEdge[1] === edge.from));

            return (
              <line
                key={`${edge.from}-${edge.to}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={isActive ? "#e5b84b" : "#3f3f46"}
                strokeWidth={isActive ? 2.5 : 1.5}
                strokeDasharray={isActive ? "6 3" : undefined}
                markerEnd={
                  isActive ? "url(#arrow-active)" : "url(#arrow-inactive)"
                }
                className="transition-all duration-300"
              />
            );
          })}

          {spec.nodes.map((node) => {
            const isActive = step.activeNodes.includes(node.id);
            const width = node.w ?? 104;
            const height = 46;

            return (
              <g key={node.id}>
                <rect
                  x={node.x - width / 2}
                  y={node.y - height / 2}
                  width={width}
                  height={height}
                  rx={10}
                  fill={isActive ? "#3a3019" : "#18181b"}
                  stroke={isActive ? "#e5b84b" : "#3f3f46"}
                  strokeWidth={isActive ? 2 : 1.5}
                  className="transition-all duration-300"
                />
                <text
                  x={node.x}
                  y={node.y - 3}
                  textAnchor="middle"
                  className="font-mono text-[11px] font-bold"
                  fill={isActive ? "#fde68a" : "#e4e4e7"}
                >
                  {node.label}
                </text>
                <text
                  x={node.x}
                  y={node.y + 12}
                  textAnchor="middle"
                  className="font-sans text-[9.5px]"
                  fill={isActive ? "#e5b84b" : "#a1a1aa"}
                >
                  {node.sublabel}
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
