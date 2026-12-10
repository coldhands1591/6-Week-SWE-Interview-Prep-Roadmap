"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export type GuideType = "framework" | "ai" | null;

interface GuideDialogProps {
  guideType: GuideType;
  onClose: () => void;
}

const SIX_STEPS = [
  {
    title: "1. Functional Requirements:",
    desc: "ระบบต้องทำอะไรได้บ้าง? ตัดฟีเจอร์รองออกให้เหลือ Core MVP",
  },
  {
    title: "2. Non-Functional Requirements:",
    desc: "ความเร็ว (Latency), ความเสถียร (Availability), การขยายตัว (Scalability) และความปลอดภัย",
  },
  {
    title: "3. Core Entities:",
    desc: "ระบุข้อมูลหลักในระบบ (เช่น User, URL, Message) และความสัมพันธ์",
  },
  {
    title: "4. APIs:",
    desc: "กำหนดหน้าตาของ Endpoint, Request/Response หรือโปรโตคอล (REST, GraphQL, WebSocket)",
  },
  {
    title: "5. High-Level Design:",
    desc: "วาดภาพรวมโครงสร้าง Services, Databases, Caches, Queues และ Clients",
  },
  {
    title: "6. Deep Dive & Trade-offs (สำคัญมากสำหรับ Senior):",
    desc: "เจาะลึกเหตุผลที่เลือกตัวเลือก A แทน B, จุดคอขวด (Bottlenecks), สิ่งที่อาจล่ม (Failure modes) และการทำ Monitoring",
  },
];

export function GuideDialog({ guideType, onClose }: GuideDialogProps) {
  return (
    <Dialog open={Boolean(guideType)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {guideType === "framework"
              ? "6-Step System Design Framework"
              : "AI Workflow & Interview Mindset (2026–2027)"}
          </DialogTitle>
        </DialogHeader>

        <div className="p-5 overflow-y-auto space-y-4 text-sm text-zinc-300 leading-relaxed">
          {guideType === "framework" ? (
            <>
              <p className="text-muted-foreground">
                กรอบแนวคิด 6 ขั้นตอนที่สามารถนำไปใช้ซ้ำได้กับทุกโจทย์ออกแบบระบบ:
              </p>
              <ol className="space-y-3">
                {SIX_STEPS.map((step) => (
                  <li
                    key={step.title}
                    className="p-3 rounded-xl bg-secondary border border-border"
                  >
                    <strong className="text-gold">{step.title}</strong>{" "}
                    {step.desc}
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <div className="p-4 rounded-xl bg-secondary border border-border space-y-2">
                <h4 className="font-bold text-gold">
                  วิธีพูดถึงการใช้ AI อย่างมืออาชีพ
                </h4>
                <p>
                  ในยุคปัจจุบันบริษัทไม่ได้ห้ามใช้ AI แต่ต้องการเห็น{" "}
                  <strong>
                    ความรับผิดชอบทางวิศวกรรม (Engineering Ownership)
                  </strong>
                  :
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
                  <li>
                    ใช้ AI เพื่อเร่งความเร็วในการสำรวจแนวคิด, สร้าง Boilerplate,
                    ดีบัก หรือเขียนเอกสาร
                  </li>
                  <li>
                    <strong>ต้องรีวิวโค้ดเองทุกบรรทัด</strong> เข้าใจการทำงาน
                    เขียน Test ตรวจสอบ และรับผิดชอบการตัดสินใจขั้นสุดท้ายด้วยตัวเอง
                  </li>
                  <li>
                    ฝึกอธิบาย Workflow ให้คล่องว่า &ldquo;AI ช่วยส่วนไหน
                    คุณตรวจสอบอะไรเองบ้าง และปรับแก้อะไรเพื่อความปลอดภัย/ประสิทธิภาพ&rdquo;
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-secondary border border-border space-y-2">
                <h4 className="font-bold text-gold">
                  Mindset ที่ทำให้เตรียมตัวง่ายขึ้น
                </h4>
                <p>
                  มองการเตรียมตัวสัมภาษณ์เป็นการ{" "}
                  <strong>&ldquo;ออกกำลังกายสมอง&rdquo;</strong>{" "}
                  เพราะเมื่อเราพึ่งพา AI ในงานประจำวันมากขึ้น การฝึก DSA และ
                  System Design จะช่วยลับคมตรรกะ การแก้ปัญหา
                  และความคิดเชิงโครงสร้างให้เฉียบคมอยู่เสมอ
                  ไม่ใช่แค่ทำเพื่อสอบผ่านครับ
                </p>
              </div>
            </>
          )}
        </div>

        <DialogFooter className="justify-end">
          <Button onClick={onClose}>เข้าใจแล้ว</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
