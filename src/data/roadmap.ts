export type TrackKey = "dsa" | "systemDesign" | "project" | "career" | "mock";
export type Difficulty = "Easy" | "Medium" | "Hard";
export type ViewMode = "overview" | "weekly" | "dsa" | "systemDesign";

export interface TaskLink {
  title: string;
  url: string;
  difficulty: Difficulty;
}

export interface RoadmapTask {
  id: string;
  text: string;
  links?: TaskLink[];
}

export interface TrackData {
  label: string;
  shortTitle: string;
  subtitle: string;
  tip: string;
  tasks: RoadmapTask[];
}

export interface RoadmapWeek {
  week: string;
  theme: string;
  tracks: Record<TrackKey, TrackData>;
}

export interface RoadmapState {
  completed: Record<string, boolean>;
  notes: Record<string, string>;
  currentView: ViewMode;
  selectedWeek: string;
}

export const TRACK_KEYS: TrackKey[] = [
  "dsa",
  "systemDesign",
  "project",
  "career",
  "mock",
];

export const WEEKDAY_TRACK_KEYS: TrackKey[] = [
  "dsa",
  "systemDesign",
  "project",
  "career",
];

export const ROADMAP_DATA: RoadmapWeek[] = [
  {
    week: "01",
    theme: "วางรากฐาน ปรับเรซูเม่ และเริ่มสมัครตั้งแต่วันแรก",
    tracks: {
      dsa: {
        label: "DSA TODOs",
        shortTitle: "2–3 algorithms",
        subtitle: "Hashmap / Frequency Counter & Two Pointers",
        tip: "อย่าเพิ่งรีบเขียนโค้ด ฝึกพูดออกเสียง (Think Out Loud) ตั้งแต่การถามเคลียร์โจทย์ วิเคราะห์ Brute Force แล้วค่อยปรับปรุงให้ดีขึ้น",
        tasks: [
          {
            id: "w1-dsa-1",
            text: "ทำความเข้าใจ Pattern: Hashmap & Two Pointers (การลดความซับซ้อนจาก O(n²) เป็น O(n))",
          },
          {
            id: "w1-dsa-2",
            text: "ฝึกทำโจทย์แนะนำ: Two Sum หรือ Valid Anagram (เน้นความเร็วและเขียนโค้ดให้อ่านง่าย)",
            links: [
              {
                title: "1. Two Sum",
                url: "https://leetcode.com/problems/two-sum/",
                difficulty: "Easy",
              },
              {
                title: "242. Valid Anagram",
                url: "https://leetcode.com/problems/valid-anagram/",
                difficulty: "Easy",
              },
            ],
          },
          {
            id: "w1-dsa-3",
            text: "ฝึกทำโจทย์แนะนำ: Container With Most Water หรือ 3Sum (ฝึกจัดการ Edge Cases และวิเคราะห์ Time/Space)",
            links: [
              {
                title: "11. Container With Most Water",
                url: "https://leetcode.com/problems/container-with-most-water/",
                difficulty: "Medium",
              },
              {
                title: "15. 3Sum",
                url: "https://leetcode.com/problems/3sum/",
                difficulty: "Medium",
              },
            ],
          },
        ],
      },
      systemDesign: {
        label: "SYSTEM DESIGN TODOs",
        shortTitle: "Learn the framework",
        subtitle: "เรียนรู้กรอบแนวคิด 6 ขั้นตอน (6-Step Framework)",
        tip: "เป้าหมายไม่ใช่การท่องจำ Diagram แต่คือการมีโครงสร้างการคิดที่หยิบไปใช้กับโจทย์ใหม่ที่ไม่เคยเจอได้อย่างใจเย็น",
        tasks: [
          {
            id: "w1-sd-1",
            text: "ศึกษา 6 ขั้นตอน: Functional -> Non-Functional -> Core Entities -> APIs -> High-Level -> Deep Dive",
          },
          {
            id: "w1-sd-2",
            text: "ทบทวนพื้นฐาน Building Blocks: Load Balancer, Caching (Redis), SQL vs NoSQL, CDN และ Message Queue",
          },
          {
            id: "w1-sd-3",
            text: "เลือกเครื่องมือวาด Diagram ที่ถนัด (เช่น Excalidraw) และลองวาดโครงสร้างเว็บพื้นฐานให้คล่องมือ",
          },
        ],
      },
      project: {
        label: "PROJECT",
        shortTitle: "Repo setup + architecture",
        subtitle: "กำหนดสโคป MVP และวางโครงสร้างโปรเจกต์",
        tip: "ไม่ต้องรอไอเดียสตาร์ทอัพระดับยูนิคอร์น เลือกโปรเจกต์ที่ใช้งานได้จริง สเกลพอเหมาะ และทำให้เสร็จสมบูรณ์อย่างมีคุณภาพ",
        tasks: [
          {
            id: "w1-prj-1",
            text: "เลือกไอเดียโปรเจกต์ Full-Stack 1 ชิ้น (เช่น Task Manager, Booking System หรือ Mini SaaS) และกำหนดขอบเขต MVP",
          },
          {
            id: "w1-prj-2",
            text: "ตั้งค่า Git Repository, โครงสร้างโฟลเดอร์, Linter/Formatter และ Environment Config",
          },
          {
            id: "w1-prj-3",
            text: "วางแผน Tech Stack และตั้งค่า Test Runner สำหรับการพัฒนาแบบ TDD ในสัปดาห์ถัดไป",
          },
        ],
      },
      career: {
        label: "CAREER",
        shortTitle: "CV + ATS optimisation",
        subtitle: "ปรับเรซูเม่ให้ผ่านระบบคัดกรองและเริ่มยื่นสมัคร",
        tip: "Apply From Day One! ยื่นสมัครเพื่อดูฟีดแบ็กจากตลาดจริงว่า CV ของเราเรียกสัมภาษณ์ได้ดีแค่ไหน",
        tasks: [
          {
            id: "w1-car-1",
            text: "ปรับปรุง CV ให้รองรับระบบ ATS (ใช้หัวข้อมาตรฐาน หลีกเลี่ยงตารางซับซ้อนหรือกราฟิกที่ระบบอ่านไม่ได้)",
          },
          {
            id: "w1-car-2",
            text: 'เขียน Bullet Points ของประสบการณ์ทำงานโดยเน้น "ผลลัพธ์เชิงตัวเลข (Impact)" แทนการลิสต์แค่หน้าที่',
          },
          {
            id: "w1-car-3",
            text: "เริ่มยื่นสมัครงานชุดแรก (5–10 ตำแหน่ง) เพื่อทดสอบตลาดและเก็บข้อมูลการตอบกลับ",
          },
        ],
      },
      mock: {
        label: "LIVE MOCK",
        shortTitle: "Mock session + feedback",
        subtitle: "ประเมินพื้นฐาน Coding & การสื่อสาร",
        tip: "ลองอัดหน้าจอและเสียงตัวเองไว้ดูย้อนหลัง จะช่วยให้เห็นจุดที่เงียบไปนานหรืออธิบายวนไปวนมาได้ชัดที่สุด",
        tasks: [
          {
            id: "w1-mock-1",
            text: "จับเวลา 45 นาที ทำโจทย์ Two Pointers/Hashmap 1 ข้อแบบไม่ใช้ Autocomplete พร้อมพูดอธิบายตลอดเวลา",
          },
          {
            id: "w1-mock-2",
            text: "จดบันทึก Feedback: จุดที่ติดขัด, Edge cases ที่ลืมเช็ก และสิ่งที่ต้องปรับในสัปดาห์ที่ 2",
          },
        ],
      },
    },
  },
  {
    week: "02",
    theme: "ออกแบบระบบโปรเจกต์ สร้าง Backend และปรับ LinkedIn",
    tracks: {
      dsa: {
        label: "DSA TODOs",
        shortTitle: "2–3 algorithms",
        subtitle: "Sliding Window & Fast & Slow Pointers",
        tip: 'ฝึกสังเกตคีย์เวิร์ดในโจทย์ เช่น "contiguous subarray" หรือ "longest substring" มักจะชี้ไปที่ Sliding Window',
        tasks: [
          {
            id: "w2-dsa-1",
            text: "ทำความเข้าใจ Pattern: Sliding Window (แบบขนาดคงที่ และขนาดยืดหยุ่น) และ Fast & Slow Pointers",
          },
          {
            id: "w2-dsa-2",
            text: "ฝึกทำโจทย์แนะนำ: Longest Substring Without Repeating Characters",
            links: [
              {
                title: "3. Longest Substring Without Repeating Characters",
                url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
                difficulty: "Medium",
              },
            ],
          },
          {
            id: "w2-dsa-3",
            text: "ฝึกทำโจทย์แนะนำ: Best Time to Buy and Sell Stock หรือ Linked List Cycle",
            links: [
              {
                title: "121. Best Time to Buy and Sell Stock",
                url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
                difficulty: "Easy",
              },
              {
                title: "141. Linked List Cycle",
                url: "https://leetcode.com/problems/linked-list-cycle/",
                difficulty: "Easy",
              },
            ],
          },
        ],
      },
      systemDesign: {
        label: "SYSTEM DESIGN TODOs",
        shortTitle: "Design your project",
        subtitle: "นำ 6-Step Framework มาออกแบบโปรเจกต์ตัวเอง",
        tip: 'นี่คือการซ้อมรอบ Technical Deep Dive ที่ดีที่สุด เพราะคุณต้องตอบให้ได้ว่า "ทำไมถึงเลือก Database และโครงสร้างแบบนี้"',
        tasks: [
          {
            id: "w2-sd-1",
            text: "เขียน Functional & Non-Functional Requirements ของโปรเจกต์ตัวเองให้ชัดเจน",
          },
          {
            id: "w2-sd-2",
            text: "ออกแบบ Database Schema (Entities & Relationships) และกำหนด API Contract (REST/GraphQL)",
          },
          {
            id: "w2-sd-3",
            text: "วาด High-Level Architecture Diagram ของโปรเจกต์เก็บไว้ใส่ใน README",
          },
        ],
      },
      project: {
        label: "PROJECT",
        shortTitle: "Backend I — schema, API, auth · TDD",
        subtitle: "สร้างแกนหลัก Backend พร้อมระบบยืนยันตัวตน",
        tip: "เน้นเขียนเทสต์ (TDD) ควบคู่ไปด้วย เพื่อให้มั่นใจว่า API ทำงานถูกต้องและโชว์ความเป็นมืออาชีพในระดับ Mid-Senior",
        tasks: [
          {
            id: "w2-prj-1",
            text: "สร้าง Database Schema และตั้งค่า Migration/ORM ให้พร้อมใช้งาน",
          },
          {
            id: "w2-prj-2",
            text: "พัฒนา Core CRUD APIs ตามที่ได้ออกแบบไว้ใน System Design",
          },
          {
            id: "w2-prj-3",
            text: "เพิ่มระบบ Authentication & Authorization (เช่น JWT/Session + Password Hashing) พร้อมเขียน Unit/Integration Tests",
          },
        ],
      },
      career: {
        label: "CAREER",
        shortTitle: "LinkedIn optimisation",
        subtitle: "ปรับโปรไฟล์ LinkedIn ให้ดึงดูด Recruiter",
        tip: "ให้เรื่องราวใน CV และ LinkedIn สอดคล้องกัน 100% เพื่อสร้าง Positioning ที่ชัดเจนสำหรับตำแหน่งเป้าหมาย",
        tasks: [
          {
            id: "w2-car-1",
            text: "ปรับ Headline และ Summary (About) ให้ระบุบทบาท, Tech Stack หลัก และปัญหาที่คุณถนัดแก้",
          },
          {
            id: "w2-car-2",
            text: "อัปเดตรายละเอียดงานและเพิ่มคีย์เวิร์ดที่ตรงกับ Job Description ของตำแหน่ง Mid-Senior",
          },
          {
            id: "w2-car-3",
            text: "ตั้งค่า Open to Work (เฉพาะ Recruiter) และเริ่มเชื่อมต่อกับ Tech Recruiters หรือ Hiring Managers",
          },
        ],
      },
      mock: {
        label: "LIVE MOCK",
        shortTitle: "Mock session + feedback",
        subtitle: "ซ้อมอธิบาย Project Architecture + Live Coding",
        tip: 'ฝึกตอบคำถามว่า "ถ้าต้องเลือกเทคโนโลยีอื่นแทนตัวนี้ มีข้อดีข้อเสียต่างกันอย่างไร?"',
        tasks: [
          {
            id: "w2-mock-1",
            text: "ซ้อมนำเสนอ Architecture โปรเจกต์ตัวเองให้จบใน 10–15 นาที พร้อมอธิบายเหตุผลเบื้องหลังการเลือก DB/Auth",
          },
          {
            id: "w2-mock-2",
            text: "จับเวลาทำโจทย์ Sliding Window 1 ข้อ และสรุป Feedback เพื่อปรับปรุง",
          },
        ],
      },
    },
  },
  {
    week: "03",
    theme: "ลุย System Design Case 1, เสริมความแกร่ง Backend และปั้น GitHub",
    tracks: {
      dsa: {
        label: "DSA TODOs",
        shortTitle: "2–3 algorithms",
        subtitle: "Stack / Monotonic Stack & Binary Search",
        tip: 'Binary Search ไม่ได้ใช้แค่หาตัวเลขใน Array ที่เรียงแล้ว แต่ใช้หาคำตอบบน "ขอบเขตของคำตอบ (Search Space)" ได้ด้วย',
        tasks: [
          {
            id: "w3-dsa-1",
            text: "ทบทวน Pattern: Stack / Monotonic Stack และ Binary Search (ระวัง Infinite Loop และเงื่อนไขขอบเขต)",
          },
          {
            id: "w3-dsa-2",
            text: "ฝึกทำโจทย์แนะนำ: Valid Parentheses หรือ Daily Temperatures",
            links: [
              {
                title: "20. Valid Parentheses",
                url: "https://leetcode.com/problems/valid-parentheses/",
                difficulty: "Easy",
              },
              {
                title: "739. Daily Temperatures",
                url: "https://leetcode.com/problems/daily-temperatures/",
                difficulty: "Medium",
              },
            ],
          },
          {
            id: "w3-dsa-3",
            text: "ฝึกทำโจทย์แนะนำ: Search in Rotated Sorted Array หรือ Koko Eating Bananas",
            links: [
              {
                title: "33. Search in Rotated Sorted Array",
                url: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
                difficulty: "Medium",
              },
              {
                title: "875. Koko Eating Bananas",
                url: "https://leetcode.com/problems/koko-eating-bananas/",
                difficulty: "Medium",
              },
            ],
          },
        ],
      },
      systemDesign: {
        label: "SYSTEM DESIGN TODOs",
        shortTitle: "System Design Case 1 — high level",
        subtitle: "ออกแบบภาพรวมระบบ (เช่น URL Shortener / News Feed)",
        tip: "ในรอบ High-Level ให้โฟกัสที่การเชื่อมต่อภาพรวมให้ครบทุก Flow (Read Path & Write Path) ก่อนลงรายละเอียดลึก",
        tasks: [
          {
            id: "w3-sd-1",
            text: "เลือก Case 1 (แนะนำ: URL Shortener หรือ News Feed) แล้วเคลียร์ Functional / Non-Functional Requirements",
          },
          {
            id: "w3-sd-2",
            text: "กำหนด Core Entities และออกแบบ API Endpoints หลัก (เช่น POST /shorten, GET /:code)",
          },
          {
            id: "w3-sd-3",
            text: "วาด High-Level Diagram แสดง Client, Load Balancer, App Services, Database และ Cache Layer",
          },
        ],
      },
      project: {
        label: "PROJECT",
        shortTitle: "Backend II — validation, errors, data flow · TDD",
        subtitle: "ยกระดับ Backend ให้พร้อมรับมือการใช้งานจริง",
        tip: 'บริษัทชอบถามมากว่า "จะเกิดอะไรขึ้นเมื่อระบบพังหรือผู้ใช้ส่งข้อมูลผิดๆ เข้ามา?" สัปดาห์นี้คือคำตอบของคำถามนั้น',
        tasks: [
          {
            id: "w3-prj-1",
            text: "เพิ่มระบบ Input Validation ที่รัดกุมทุก Endpoint (เช่น ใช้ Zod, Joi หรือ Pydantic)",
          },
          {
            id: "w3-prj-2",
            text: "สร้าง Global Error Handling Middleware ให้ส่ง HTTP Status Code และ Error Format ที่สม่ำเสมอ",
          },
          {
            id: "w3-prj-3",
            text: "เขียน Test ครอบคลุม Failure Scenarios (Invalid input, Unauthorized, Not found) และจัดระเบียบ Data Flow",
          },
        ],
      },
      career: {
        label: "CAREER",
        shortTitle: "GitHub profile optimisation",
        subtitle: "จัดหน้าบ้าน GitHub ให้ดูเป็นมืออาชีพ",
        tip: "เมื่อ Technical Interviewer กดเข้า GitHub คุณ เขาควรเห็นโค้ดที่สะอาด โครงสร้างชัดเจน และอ่านรู้เรื่องใน 30 วินาที",
        tasks: [
          {
            id: "w3-car-1",
            text: "สร้างหรือปรับปรุง GitHub Profile README แนะนำตัวและ Tech Stack แบบกระชับ",
          },
          {
            id: "w3-car-2",
            text: "ปักหมุด (Pin) โปรเจกต์หลักที่กำลังสร้าง พร้อมซ่อน Repo ทดลองหรือโค้ดเก่าที่ไม่เรียบร้อย",
          },
          {
            id: "w3-car-3",
            text: "ตรวจสอบความสะอาดของ Commit Messages และโครงสร้างโค้ดในโปรเจกต์หลัก",
          },
        ],
      },
      mock: {
        label: "LIVE MOCK",
        shortTitle: "Mock session + feedback",
        subtitle: "ซ้อม System Design Case 1 (High-Level) + Coding",
        tip: "ฝึกวาด Diagram ไปพร้อมกับการอธิบาย อย่าเงียบวาดจนเสร็จแล้วค่อยพูด",
        tasks: [
          {
            id: "w3-mock-1",
            text: "จับเวลา 25 นาที วาดและอธิบาย High-Level Design ของ Case 1 ตั้งแต่ Step 1 ถึง Step 5",
          },
          {
            id: "w3-mock-2",
            text: "จับเวลา 35 นาที ทำโจทย์ Stack หรือ Binary Search 1 ข้อ และสรุปจุดต้องแก้ไข",
          },
        ],
      },
    },
  },
  {
    week: "04",
    theme: "เจาะลึก Trade-offs, เชื่อมต่อ Frontend และวางกลยุทธ์หางาน",
    tracks: {
      dsa: {
        label: "DSA TODOs",
        shortTitle: "2–3 algorithms",
        subtitle: "Linked List Reversal & Tree BFS / DFS",
        tip: "สำหรับโจทย์ Tree ให้ฝึกคิดทั้งแบบ Recursion (DFS) และใช้ Queue (BFS) และระวังกรณี Node เป็น null",
        tasks: [
          {
            id: "w4-dsa-1",
            text: "ทำความเข้าใจ Pattern: In-place Linked List Reversal และ Tree Traversal (Pre/In/Post-order, Level-order)",
          },
          {
            id: "w4-dsa-2",
            text: "ฝึกทำโจทย์แนะนำ: Reverse Linked List หรือ Merge Two Sorted Lists",
            links: [
              {
                title: "206. Reverse Linked List",
                url: "https://leetcode.com/problems/reverse-linked-list/",
                difficulty: "Easy",
              },
              {
                title: "21. Merge Two Sorted Lists",
                url: "https://leetcode.com/problems/merge-two-sorted-lists/",
                difficulty: "Easy",
              },
            ],
          },
          {
            id: "w4-dsa-3",
            text: "ฝึกทำโจทย์แนะนำ: Binary Tree Level Order Traversal หรือ Lowest Common Ancestor",
            links: [
              {
                title: "102. Binary Tree Level Order Traversal",
                url: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
                difficulty: "Medium",
              },
              {
                title: "236. Lowest Common Ancestor of a Binary Tree",
                url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
                difficulty: "Medium",
              },
            ],
          },
        ],
      },
      systemDesign: {
        label: "SYSTEM DESIGN TODOs",
        shortTitle: "System Design Case 1 — deep dive",
        subtitle: "เจาะลึกข้อดีข้อเสีย (Trade-offs) และจุดคอขวด",
        tip: "สำหรับระดับ Senior นี่คือจุดชี้ขาด ต้องอธิบายให้ได้ว่าจะ Scale ระบบอย่างไรเมื่อ Traffic โต 10 เท่า และมีจุดไหนที่อาจล่มได้บ้าง",
        tasks: [
          {
            id: "w4-sd-1",
            text: "เจาะลึก Unique ID Generation (เช่น Base62, Counter vs Hash + Collision Handling) หรือ Feed Ranking",
          },
          {
            id: "w4-sd-2",
            text: "วิเคราะห์ Read-Heavy Traffic: กลยุทธ์ Caching (Cache-aside, Eviction policy) และ Database Indexing",
          },
          {
            id: "w4-sd-3",
            text: "อธิบายการแยก Read/Write (Read Replicas), Rate Limiting และการทำ Monitoring/Alerting",
          },
        ],
      },
      project: {
        label: "PROJECT",
        shortTitle: "Frontend — data fetching, state, rendering · TDD",
        subtitle: "สร้างหน้าบ้านเชื่อมต่อ API และจัดการ State อย่างมืออาชีพ",
        tip: "อย่าลืมจัดการ UX ในสถานะต่างๆ ให้ครบ: Loading state, Empty state และ Error state",
        tasks: [
          {
            id: "w4-prj-1",
            text: "พัฒนา UI หลักของ MVP เชื่อมต่อกับ Backend API ที่สร้างไว้ (Data Fetching & Auth Flow)",
          },
          {
            id: "w4-prj-2",
            text: "จัดการ State Management (Server state vs Client state) และการ Render ให้ลื่นไหล",
          },
          {
            id: "w4-prj-3",
            text: "เขียน Frontend Component / Integration Tests ครอบคลุม User Flow หลัก",
          },
        ],
      },
      career: {
        label: "CAREER",
        shortTitle: "Job search strategy",
        subtitle: "ติดตามสถิติการสมัครและปรับกลยุทธ์เชิงรุก",
        tip: "การจด Application Tracker ช่วยให้เห็นชัดว่าเราติดด่านไหน (ไม่ผ่าน CV, ตก Coding หรือตก System Design) จะได้แก้ได้ตรงจุด",
        tasks: [
          {
            id: "w4-car-1",
            text: "สร้างตาราง Application Tracker บันทึกบริษัท, ตำแหน่ง, ขั้นตอนล่าสุด และคำถามที่เจอซ้ำๆ",
          },
          {
            id: "w4-car-2",
            text: "คัดกรองบริษัทเป้าหมาย (Target List) และเริ่มขอ Referral จากคนรู้จักหรือรุ่นพี่ในสายงาน",
          },
          {
            id: "w4-car-3",
            text: "วิเคราะห์อัตราการตอบกลับจาก 3 สัปดาห์แรก แล้วปรับปรุง CV/ข้อความทักทายหากจำเป็น",
          },
        ],
      },
      mock: {
        label: "LIVE MOCK",
        shortTitle: "Mock session + feedback",
        subtitle: "ซ้อม System Design Deep Dive + Tree/Linked List",
        tip: 'ฝึกตั้งคำถามท้าทายตัวเอง เช่น "ถ้า Redis ล่มพร้อมกันหมด Database จะรับไหวไหม?"',
        tasks: [
          {
            id: "w4-mock-1",
            text: "ซ้อมตอบคำถาม Deep Dive ของ Case 1 (30 นาที) เน้นการเปรียบเทียบ Trade-offs ระหว่างตัวเลือก A กับ B",
          },
          {
            id: "w4-mock-2",
            text: "จับเวลาทำโจทย์ Tree BFS/DFS 1 ข้อ และทบทวนความชัดเจนของการอธิบาย Recursion",
          },
        ],
      },
    },
  },
  {
    week: "05",
    theme: "ลุย Case 2 (Real-time), เพิ่มฟีเจอร์ AI และเตรียมเรื่องเล่า Behavioral",
    tracks: {
      dsa: {
        label: "DSA TODOs",
        shortTitle: "2–3 algorithms",
        subtitle: "Graph BFS / DFS & Heap / Priority Queue",
        tip: "โจทย์ Graph มักมาในรูปแบบ Grid (เมทริกซ์ 2 มิติ) หรือความสัมพันธ์ (Dependencies) อย่าลืมใช้ visited set กันวนลูปซ้ำ",
        tasks: [
          {
            id: "w5-dsa-1",
            text: "ทบทวน Pattern: Graph Traversal (BFS/DFS, Topological Sort) และ Heap / Priority Queue (Top K)",
          },
          {
            id: "w5-dsa-2",
            text: "ฝึกทำโจทย์แนะนำ: Number of Islands หรือ Course Schedule",
            links: [
              {
                title: "200. Number of Islands",
                url: "https://leetcode.com/problems/number-of-islands/",
                difficulty: "Medium",
              },
              {
                title: "207. Course Schedule",
                url: "https://leetcode.com/problems/course-schedule/",
                difficulty: "Medium",
              },
            ],
          },
          {
            id: "w5-dsa-3",
            text: "ฝึกทำโจทย์แนะนำ: Top K Frequent Elements หรือ Kth Largest Element",
            links: [
              {
                title: "347. Top K Frequent Elements",
                url: "https://leetcode.com/problems/top-k-frequent-elements/",
                difficulty: "Medium",
              },
              {
                title: "215. Kth Largest Element in an Array",
                url: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
                difficulty: "Medium",
              },
            ],
          },
        ],
      },
      systemDesign: {
        label: "SYSTEM DESIGN TODOs",
        shortTitle: "System Design Case 2 — high level",
        subtitle: "ออกแบบภาพรวมระบบ Real-time (เช่น Chat App)",
        tip: "เปรียบเทียบให้ชัดเจนว่าทำไมถึงเลือก WebSockets แทน HTTP Polling หรือ Server-Sent Events (SSE)",
        tasks: [
          {
            id: "w5-sd-1",
            text: "เลือก Case 2 (แนะนำ: Chat Application เช่น WhatsApp/Slack) แล้วเคลียร์ Requirements (1-on-1, Group, Online status)",
          },
          {
            id: "w5-sd-2",
            text: "ออกแบบ Entities (Users, Channels, Messages) และโปรโตคอลการสื่อสาร (HTTP + WebSockets)",
          },
          {
            id: "w5-sd-3",
            text: "วาด High-Level Architecture: Chat Servers, Presence Service, Message Queue และ Storage",
          },
        ],
      },
      project: {
        label: "PROJECT",
        shortTitle: "AI — feature integration or AI agent built",
        subtitle: "ผสานฟีเจอร์ AI ที่ใช้งานได้จริงและตรวจสอบได้",
        tip: "สำคัญมากในปี 2026: คุณใช้ AI ช่วยสร้างได้ แต่ต้องรีวิวโค้ดเองทั้งหมด เข้าใจทุกบรรทัด และอธิบาย AI Workflow ของตัวเองได้",
        tasks: [
          {
            id: "w5-prj-1",
            text: "เพิ่มฟีเจอร์ AI ที่มีประโยชน์จริงเข้าโปรเจกต์ (เช่น สรุปข้อมูล, Smart Search หรือ AI Agent ช่วยทำงาน)",
          },
          {
            id: "w5-prj-2",
            text: "จัดการ Prompt Engineering, Rate Limiting, Fallback เมื่อ AI API ล่ม และป้องกัน Prompt Injection พื้นฐาน",
          },
          {
            id: "w5-prj-3",
            text: "จดบันทึก AI Workflow: ส่วนไหนให้ AI ช่วย, ส่วนไหนตรวจสอบ/แก้เอง และทดสอบผลลัพธ์อย่างไร",
          },
        ],
      },
      career: {
        label: "CAREER",
        shortTitle: "Behavioural stories from your work",
        subtitle: "เตรียมเรื่องเล่าจากประสบการณ์จริง (Evidence-based)",
        tip: 'รอบ Behavioral ตัดสินได้ทั้งการได้ Offer และระดับเงินเดือน อย่าพูดลอยๆ ว่า "ผมใส่ใจคุณภาพ" แต่ให้เล่าเหตุการณ์จริงเป็นหลักฐาน',
        tasks: [
          {
            id: "w5-car-1",
            text: "เตรียมเรื่องเล่าโครงสร้าง STAR/SARL อย่างน้อย 4 เรื่อง: 1) การตัดสินใจทางเทคนิคที่ยาก 2) โปรเจกต์ที่ผิดแผน",
          },
          {
            id: "w5-car-2",
            text: "เตรียมเรื่องเล่าเพิ่ม: 3) เหตุการณ์ Production Incident/บั๊กร้ายแรง 4) การทำงานร่วมกับ Product/Design หรือแก้ความขัดแย้ง",
          },
          {
            id: "w5-car-3",
            text: 'ซ้อมเล่าเรื่อง "วิธีใช้ AI ในการทำงานอย่างมีความรับผิดชอบและเป็นมืออาชีพ"',
          },
        ],
      },
      mock: {
        label: "LIVE MOCK",
        shortTitle: "Mock session + feedback",
        subtitle: "ซ้อม Behavioral Interview + โจทย์ Graph/Heap",
        tip: 'เล่าเรื่องแต่ละข้อให้กระชับใน 2–3 นาที เน้นส่วน Action (สิ่งที่ "คุณ" ทำ) และ Result (ผลลัพธ์ที่วัดได้)',
        tasks: [
          {
            id: "w5-mock-1",
            text: "ซ้อมตอบคำถาม Behavioral 3 ข้อติดกัน พร้อมรับ Feedback เรื่องความกระชับและความชัดเจนของบทบาท",
          },
          {
            id: "w5-mock-2",
            text: "จับเวลาทำโจทย์ Graph หรือ Heap 1 ข้อ และสรุปบทเรียน",
          },
        ],
      },
    },
  },
  {
    week: "06",
    theme: "ปิดจ๊อบ Deploy โปรเจกต์, เจาะลึก Case 2 และเตรียมต่อรองเงินเดือน",
    tracks: {
      dsa: {
        label: "DSA TODOs",
        shortTitle: "2–3 algorithms",
        subtitle: "Dynamic Programming (พื้นฐาน) & Backtracking",
        tip: "สำหรับ DP ให้เริ่มจากการหา Subproblem และเขียนแบบ Recursion + Memoization (Top-down) ก่อนถ้ายังไม่คล่องแบบตาราง",
        tasks: [
          {
            id: "w6-dsa-1",
            text: "ทำความเข้าใจ Pattern: 1D/2D Dynamic Programming พื้นฐาน และ Backtracking (Decision Tree)",
          },
          {
            id: "w6-dsa-2",
            text: "ฝึกทำโจทย์แนะนำ: Climbing Stairs หรือ Coin Change",
            links: [
              {
                title: "70. Climbing Stairs",
                url: "https://leetcode.com/problems/climbing-stairs/",
                difficulty: "Easy",
              },
              {
                title: "322. Coin Change",
                url: "https://leetcode.com/problems/coin-change/",
                difficulty: "Medium",
              },
            ],
          },
          {
            id: "w6-dsa-3",
            text: "ฝึกทำโจทย์แนะนำ: Subsets หรือ Permutations พร้อมทบทวน Pattern ที่ยังอ่อนจากสัปดาห์ 1–5",
            links: [
              {
                title: "78. Subsets",
                url: "https://leetcode.com/problems/subsets/",
                difficulty: "Medium",
              },
              {
                title: "46. Permutations",
                url: "https://leetcode.com/problems/permutations/",
                difficulty: "Medium",
              },
            ],
          },
        ],
      },
      systemDesign: {
        label: "SYSTEM DESIGN TODOs",
        shortTitle: "System Design Case 2 — deep dive",
        subtitle: "เจาะลึก Trade-offs ระบบ Real-time & Concurrency",
        tip: "แสดงให้เห็นว่าคุณคิดเผื่อเคสที่ระบบทำงานไม่สมบูรณ์ เช่น เน็ตหลุด ข้อความส่งซ้ำ หรือลำดับข้อความสลับกัน",
        tasks: [
          {
            id: "w6-sd-1",
            text: "เจาะลึก Message Ordering (Timestamp vs Sequence ID) และ Delivery Guarantees (At-least-once + Idempotency)",
          },
          {
            id: "w6-sd-2",
            text: "อธิบายการจัดการเมื่อ User ออฟไลน์ (Push Notifications, Sync ข้อความค้างเมื่อกลับมาออนไลน์)",
          },
          {
            id: "w6-sd-3",
            text: "วิเคราะห์การ Scale WebSocket Servers (Stateful connections, Pub/Sub) และแผนการทำ Monitoring",
          },
        ],
      },
      project: {
        label: "PROJECT",
        shortTitle: "Deployment + bug fixing",
        subtitle: "นำขึ้น Production จริง และเตรียมเอกสาร Walkthrough",
        tip: "โปรเจกต์ที่คลิกเปิดลองเล่นได้จริง พร้อม README ที่สวยและมี Diagram จะสร้างความประทับใจได้เหนือกว่าคู่แข่งหลายเท่า",
        tasks: [
          {
            id: "w6-prj-1",
            text: "Deploy ทั้ง Frontend, Backend และ Database ขึ้น Cloud ให้ใช้งานได้จริง พร้อมเช็ก Env & Security",
          },
          {
            id: "w6-prj-2",
            text: "ทดสอบ End-to-End และไล่เก็บ Bug สุดท้ายให้เรียบร้อย",
          },
          {
            id: "w6-prj-3",
            text: "เขียน README.md ฉบับสมบูรณ์ (ฟีเจอร์, Architecture Diagram, Trade-offs, วิธีรัน) และซ้อม Demo Walkthrough 5 นาที",
          },
        ],
      },
      career: {
        label: "CAREER",
        shortTitle: "Salary negotiation + offer evaluation",
        subtitle: "เตรียมพร้อมรับ Offer และต่อรองผลตอบแทน",
        tip: "อย่าประเมินค่าตัวเองต่ำเกินไป ศึกษาช่วงเงินเดือนตลาดและมองภาพรวม Total Compensation (เงินเดือน, โบนัส, หุ้น, สวัสดิการ, การเติบโต)",
        tasks: [
          {
            id: "w6-car-1",
            text: "สำรวจฐานเงินเดือนตลาดสำหรับตำแหน่ง Mid-Senior ใน Tech Stack และกลุ่มบริษัทเป้าหมาย",
          },
          {
            id: "w6-car-2",
            text: "เตรียมเกณฑ์การประเมิน Offer (เช่น วัฒนธรรมทีม, โอกาสเติบโต, ความท้าทายทางเทคนิค, Work-life balance)",
          },
          {
            id: "w6-car-3",
            text: "ซ้อมสคริปต์การตอบคำถามเรื่องเงินเดือนที่คาดหวัง และการเจรจาต่อรอง Offer อย่างมืออาชีพ",
          },
        ],
      },
      mock: {
        label: "LIVE MOCK",
        shortTitle: "Mock session + feedback",
        subtitle: "Full Loop Simulation — ซ้อมใหญ่ครบทุกด่าน!",
        tip: "จำลองสถานการณ์เหมือนวันสัมภาษณ์จริง เพื่อลดความประหม่าและสร้างความมั่นใจสูงสุด",
        tasks: [
          {
            id: "w6-mock-1",
            text: "ซ้อมใหญ่ครบวงจร: Project Walkthrough (15 นาที) + Coding (35 นาที) + System Design (30 นาที) + Behavioral (15 นาที)",
          },
          {
            id: "w6-mock-2",
            text: "สรุปจุดแข็งทั้งหมดของคุณ และเตรียมรายการคำถามฉลาดๆ เพื่อถามกลับผู้สัมภาษณ์",
          },
        ],
      },
    },
  },
];

export const VALID_TASK_IDS = new Set(
  ROADMAP_DATA.flatMap((w) =>
    TRACK_KEYS.flatMap((key) => w.tracks[key].tasks.map((t) => t.id))
  )
);

export const VALID_WEEKS = new Set(ROADMAP_DATA.map((w) => w.week));
