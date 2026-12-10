export type SdCaseId =
  | "foundations"
  | "url-shortener"
  | "realtime-chat"
  | "rate-limiter";

export interface SdTradeoff {
  topic: string;
  optionA: string;
  optionB: string;
  verdict: string;
}

export interface SdCaseGuide {
  id: SdCaseId;
  weekBadge: string;
  shortName: string;
  title: string;
  summary: string;
  functionalReqs: string[];
  nonFunctionalReqs: string[];
  apis: string[];
  deepDivePoints: string[];
  tradeoffs: SdTradeoff[];
  failureModes: string[];
  diagramTitle: string;
  diagramSubtitle: string;
}

export const SD_CASES: SdCaseGuide[] = [
  {
    id: "foundations",
    weekBadge: "WEEK 01–02 · CORE",
    shortName: "Building Blocks",
    title: "Core Building Blocks & Scalable Web Architecture",
    summary:
      "โครงสร้างพื้นฐานที่ต้องหยิบมาประกอบได้คล่องในทุกโจทย์ System Design ตั้งแต่ CDN, Load Balancer, Stateless App, Cache ไปจนถึง Database Replication และ Queue",
    functionalReqs: [
      "รองรับผู้ใช้งานพร้อมกันจำนวนมาก (High Concurrency) โดยระบบไม่ล่ม",
      "แยกงานที่ต้องตอบทันที (Sync HTTP) ออกจากงานเบื้องหลังที่ช้า (Async Queue)",
    ],
    nonFunctionalReqs: [
      "Low Latency: 95th percentile < 200ms สำหรับ Read APIs",
      "High Availability: 99.9%+ ไม่มี Single Point of Failure (SPOF)",
      "Horizontal Scalability: เพิ่มเครื่อง App Server ได้ทันทีเมื่อ Traffic พุ่ง",
    ],
    apis: [
      "GET /api/v1/resources/:id  -> Read Path (ผ่าน Cache-Aside)",
      "POST /api/v1/resources     -> Write Path (ลง Primary DB + ส่ง Event เข้า Queue)",
    ],
    deepDivePoints: [
      "Stateless App Servers: ห้ามเก็บ Session ใน RAM เครื่องเดียว ให้เก็บใน Redis/JWT เพื่อให้ Load Balancer กระจายโหลดได้อิสระ",
      "Cache-Aside Pattern: อ่าน Redis ก่อน ถ้า Cache Miss ค่อยอ่าน DB แล้วเขียนกลับลง Redis พร้อม TTL",
      "Read Replicas: แยก Write ไป Primary DB และกระจาย Read ไป Replicas เพื่อลดภาระฐานข้อมูลหลัก",
    ],
    tradeoffs: [
      {
        topic: "SQL vs NoSQL",
        optionA: "SQL (PostgreSQL) — ACID, Join ง่าย, Schema ชัดเจน",
        optionB: "NoSQL (DynamoDB/Mongo) — Write scale ง่าย, Schema ยืดหยุ่น",
        verdict:
          "เริ่มจาก PostgreSQL เสมอ ยกเว้นต้องการ Write throughput มหาศาลหรือข้อมูลเป็น Key-Value/Time-series ล้วนๆ",
      },
      {
        topic: "Sync vs Async (Message Queue)",
        optionA: "Sync — ตอบกลับทันที รู้ผลเลย แต่ช้าถ้าปลายทางล่ม",
        optionB: "Async (Kafka/SQS) — ทน Traffic Spike, Retry ได้ แต่เป็น Eventual Consistency",
        verdict:
          "งานสำคัญที่ต้องรู้ผลทันที (Auth/Order) ใช้ Sync · งานช้า (Email/Analytics/Resize รูป) โยนเข้า Queue",
      },
    ],
    failureModes: [
      "Cache Stampede (Thundering Herd): คีย์ยอดฮิตหมดอายุพร้อมกัน -> แก้ด้วย Mutex Lock หรือ Probabilistic Early Expiration",
      "Replication Lag: ผู้ใช้เพิ่ง Write แล้วกด Read จาก Replica ยังไม่เห็นข้อมูล -> แก้ด้วย Read-your-own-writes (อ่านจาก Primary ชั่วคราว)",
    ],
    diagramTitle: "Standard Scalable Web Request Flow",
    diagramSubtitle:
      "ติดตามเส้นทาง Request ตั้งแต่ผู้ใช้ผ่าน CDN, Load Balancer, Redis Cache, Primary DB และ Async Worker",
  },
  {
    id: "url-shortener",
    weekBadge: "WEEK 03–04 · CASE 1",
    shortName: "URL Shortener",
    title: "Case 1: URL Shortener (TinyURL / bit.ly)",
    summary:
      "โจทย์คลาสสิกสำหรับฝึก Read-Heavy System (อ่านมากกว่าเขียน 100:1), การออกแบบ Unique Short Code (Base62) และการทำ Caching & Rate Limiting",
    functionalReqs: [
      "รับ Long URL แล้วสร้าง Short URL ที่สั้นและไม่ซ้ำ (เช่น sho.rt/aB3x9K)",
      "เมื่อผู้ใช้เข้า Short URL ให้ Redirect (301/302) ไปยัง Long URL เดิมทันที",
      "รองรับ Custom Alias และวันหมดอายุ (TTL) ของลิงก์",
    ],
    nonFunctionalReqs: [
      "Read-Heavy 100:1 (เช่น 100M reads/day vs 1M writes/day)",
      "Redirect Latency ต่ำมาก (< 20–50ms) ด้วย Redis Cache",
      "High Availability: ลิงก์ที่สร้างแล้วต้อง Redirect ได้ตลอดเวลา",
    ],
    apis: [
      "POST /api/v1/urls  { longUrl, expiresAt? } -> 201 { shortUrl, code }",
      "GET /:code         -> 302 Found (Location: https://original-url.com)",
    ],
    deepDivePoints: [
      "Base62 Encoding (a-z, A-Z, 0-9): 7 ตัวอักษรเก็บได้ 62⁷ ≈ 3.5 ล้านล้านลิงก์ เหลือเฟือหลายร้อยปี",
      "Unique ID Generation: ใช้ Distributed ID Generator (Snowflake) หรือ DB Sequence Range + Base62 เพื่อไม่ต้องเช็ก Collision ซ้ำ",
      "301 vs 302 Redirect: 301 เบราว์เซอร์จะจำไว้เอง (ลดโหลดเซิร์ฟเวอร์) แต่เก็บสถิติคลิกไม่ได้ · 302 วิ่งผ่านเซิร์ฟเวอร์ทุกครั้ง (เก็บ Analytics ได้)",
    ],
    tradeoffs: [
      {
        topic: "HTTP 301 vs 302 Redirect",
        optionA: "301 Permanent — เร็ว ลดโหลด Server เพราะ Browser Cache",
        optionB: "302 Temporary — ทุกคลิกผ่าน Server ทำให้วัด Click Analytics ได้",
        verdict:
          "ถ้าโจทย์ต้องการ Analytics/Click Tracking ต้องเลือก 302 · ถ้าเน้นประหยัด Cost สูงสุดเลือก 301",
      },
      {
        topic: "Hash (MD5/SHA256) vs Counter + Base62",
        optionA: "Hash ตัด 7 ตัว — ง่าย แต่มีโอกาสชนกัน (Collision) ต้องเช็ก DB ซ้ำ",
        optionB: "Counter/Snowflake + Base62 — ไม่ชนกัน 100% แต่เดาลำดับได้ถ้าไม่สุ่ม",
        verdict:
          "ระดับ Senior แนะนำ Key Generation Service (KGS) หรือ Snowflake + Base62 ที่รับประกันไม่ชนกัน",
      },
    ],
    failureModes: [
      "Hot Key / Viral Link: ลิงก์ดังคนกดพร้อมกันล้านครั้ง -> Cache ใน Redis + Edge CDN และใช้ Rate Limiting",
      "Malicious URLs / Spam: ควรมี Rate Limiter ต่อ IP/User และระบบสแกนลิงก์อันตรายแบบ Async",
    ],
    diagramTitle: "URL Shortener — Write Path & Cache-Aside Read Path",
    diagramSubtitle:
      "ดูลำดับการสร้าง Short Code (Write) และการ Redirect ความเร็วสูงผ่าน Redis Cache (Read)",
  },
  {
    id: "realtime-chat",
    weekBadge: "WEEK 05–06 · CASE 2",
    shortName: "Chat App",
    title: "Case 2: Real-time Chat System (WhatsApp / Slack)",
    summary:
      "เจาะลึกระบบ Stateful Connections ด้วย WebSockets, การส่งข้อความข้ามเครื่องผ่าน Redis Pub/Sub, การเรียงลำดับข้อความ และ Push Notification เมื่อออฟไลน์",
    functionalReqs: [
      "ส่งข้อความ 1-on-1 และ Group Chat แบบ Real-time",
      "แสดงสถานะ Online / Offline (Presence) และเครื่องหมายส่งแล้ว/อ่านแล้ว",
      "เก็บประวัติแชตถาวรและซิงก์ข้อความค้างเมื่อผู้ใช้กลับมาออนไลน์",
    ],
    nonFunctionalReqs: [
      "Ultra-Low Latency (< 100ms) ในการส่งข้อความถึงปลายทาง",
      "At-least-once Delivery + Idempotency (ข้อความห้ามหาย และห้ามแสดงซ้ำ)",
      "รองรับ Persistent WebSocket Connections หลายล้านเครื่องพร้อมกัน",
    ],
    apis: [
      "WS wss://chat.app/ws   (Events: send_msg, ack, typing, presence)",
      "GET /api/v1/channels/:id/messages?cursor=...  -> โหลดประวัติแชตแบบ Cursor Pagination",
    ],
    deepDivePoints: [
      "Stateful WebSocket Routing: User A ต่ออยู่ Chat Server 1 แต่ User B ต่ออยู่ Chat Server 2 -> ใช้ Redis Pub/Sub ส่งต่อข้อความข้ามเครื่อง",
      "Message Ordering: ห้ามใช้เวลาจากเครื่อง Client (นาฬิกาไม่ตรงกัน) ให้สร้าง Snowflake ID / Sequence ID ฝั่ง Server",
      "Offline Handling: ถ้า Presence Service บอกว่า User B ออฟไลน์ ให้บันทึกลง DB แล้วส่งเข้า Notification Service (APNs / FCM)",
    ],
    tradeoffs: [
      {
        topic: "WebSockets vs SSE vs HTTP Polling",
        optionA: "WebSockets — สื่อสาร 2 ทาง (Full-duplex) Latency ต่ำสุด แต่ต้องจัดการ Stateful Servers",
        optionB: "SSE / Long Polling — ผ่าน HTTP ง่าย แต่ SSE ส่งได้ทางเดียว (Server -> Client)",
        verdict:
          "Chat ที่มีการพิมพ์โต้ตอบ + Typing Indicator + Read Receipts ต้องใช้ WebSockets",
      },
      {
        topic: "Message Storage: Wide-Column (Cassandra) vs SQL",
        optionA: "Cassandra / ScyllaDB — Partition ตาม channel_id, เรียงตาม message_id, Write เร็วมหาศาล",
        optionB: "PostgreSQL (Sharded) — Query ยืดหยุ่นกว่า แต่ต้องดูแล Sharding เองเมื่อโตมาก",
        verdict:
          "ข้อมูล User/Channel เก็บใน PostgreSQL · ข้อมูล Message ปริมาณมหาศาลเก็บใน Wide-Column หรือ Sharded DB",
      },
    ],
    failureModes: [
      "Chat Server ล่ม: Client หลุดการเชื่อมต่อพร้อมกัน -> Client ต้องทำ Exponential Backoff + Jitter ตอน Reconnect เพื่อไม่ให้ยิงถล่ม Server",
      "เน็ตหลุดแล้วกดส่งซ้ำ: ใช้ `client_msg_id` (Idempotency Key) เพื่อกันข้อความเบิ้ลใน DB",
    ],
    diagramTitle: "Real-time Chat — Cross-Server WebSocket + Pub/Sub Flow",
    diagramSubtitle:
      "ติดตามข้อความจาก User A (Server 1) ผ่าน Redis Pub/Sub ไปยัง User B (Server 2) และ Offline Push",
  },
  {
    id: "rate-limiter",
    weekBadge: "SENIOR BONUS",
    shortName: "Rate Limiter & Idempotency",
    title: "Senior Bonus: Distributed Rate Limiter & Payment Idempotency",
    summary:
      "สองหัวข้อยอดฮิตที่แยก Mid-level ออกจาก Senior Engineer: การกันระบบล่มด้วย Distributed Rate Limiter (Redis) และการป้องกันตัดเงินซ้ำด้วย Idempotency Key",
    functionalReqs: [
      "จำกัดจำนวน Request ต่อ User / API Key / IP (เช่น 100 req/min) แบบแม่นยำข้ามหลาย Server",
      "หากเกินโควตาให้ตอบ HTTP 429 Too Many Requests พร้อม Header `Retry-After`",
      "สำหรับ Payment API: หากร้องขอซ้ำด้วย Idempotency-Key เดิม ต้องคืนผลลัพธ์เดิมโดยไม่ตัดเงินซ้ำ",
    ],
    nonFunctionalReqs: [
      "Latency Overhead ต่ำมาก (< 5ms) เพราะขวางอยู่หน้า API Gateway ทุก Request",
      "Atomic Operations: ป้องกัน Race Condition เมื่อมี Request ยิงเข้ามาพร้อมกันในมิลลิวินาทีเดียวกัน",
      "Fail-Open vs Fail-Closed: เลือกพฤติกรรมให้เหมาะเมื่อ Redis ล่ม",
    ],
    apis: [
      "Header: X-RateLimit-Remaining, X-RateLimit-Reset, Retry-After",
      "POST /api/v1/payments  Header: Idempotency-Key: <uuid-v4>",
    ],
    deepDivePoints: [
      "Token Bucket vs Sliding Window: Token Bucket อนุญาตให้เกิด Burst สั้นๆ ได้ดีและใช้หน่วยความจำน้อย · Sliding Window Counter แม่นยำกว่าตรงรอยต่อนาที",
      "Redis + Lua Script: รันคำสั่งอ่าน-เช็ก-ลด Token ให้เป็น Atomic ในคำสั่งเดียว ป้องกัน Race Condition",
      "Payment Idempotency Flow: ล็อก `idempotency_key` ใน DB (Unique Constraint) ก่อนเรียก Payment Gateway และเก็บ Response ไว้คืนเมื่อ Client Retry",
    ],
    tradeoffs: [
      {
        topic: "Fail-Open vs Fail-Closed (เมื่อ Redis ล่ม)",
        optionA: "Fail-Open — ปล่อย Request ผ่านไปก่อน เพื่อไม่ให้ลูกค้าใช้งานไม่ได้",
        optionB: "Fail-Closed — บล็อกไว้ก่อนเพื่อความปลอดภัยสูงสุด",
        verdict:
          "API ทั่วไปมักเลือก Fail-Open + Alert ทันที · ระบบการเงิน/Auth เสี่ยงสูงเลือก Fail-Closed หรือ Local Fallback",
      },
      {
        topic: "Rate Limiter ที่ API Gateway vs Application Layer",
        optionA: "API Gateway (Edge) — กัน Traffic ขยะก่อนถึง App Servers",
        optionB: "App Layer — ทำกฎซับซ้อนตาม Business Logic (เช่น Tier ลูกค้า) ได้ละเอียดกว่า",
        verdict:
          "ใช้ร่วมกัน: Edge กัน DDoS/IP Flood และ App Layer คุม Quota ตามแผนสมาชิก",
      },
    ],
    failureModes: [
      "Race Condition ในการตัดเงินซ้ำ: Request เดิมยิงพร้อมกัน 2 เส้น -> ใช้ Database Unique Constraint บน `(user_id, idempotency_key)`",
      "Redis Memory เต็ม: ตั้ง TTL ให้ทุก Rate Limit Key และใช้ Eviction Policy ที่เหมาะสม",
    ],
    diagramTitle: "API Gateway Rate Limiter & Idempotent Payment Flow",
    diagramSubtitle:
      "ดูการเช็กโควตาแบบ Atomic ใน Redis และการป้องกัน Double Charge ด้วย Idempotency Key",
  },
];

export function getSdCaseForWeek(week: string): SdCaseId {
  if (week === "01" || week === "02") return "foundations";
  if (week === "03" || week === "04") return "url-shortener";
  if (week === "05" || week === "06") return "realtime-chat";
  return "foundations";
}
