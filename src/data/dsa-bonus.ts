import type { TaskLink } from "@/data/roadmap";

export type BonusDsaVisualizerType =
  | "intervals"
  | "union-find"
  | "trie"
  | "dijkstra"
  | "dp-2d";

export interface BonusDsaPattern {
  id: string;
  badge: string;
  name: string;
  tagline: string;
  intuition: string;
  whenToUse: string[];
  complexity: {
    bruteForce: string;
    optimized: string;
    space: string;
  };
  templateCode: string;
  pitfalls: string[];
  practiceLinks: TaskLink[];
  visualizerType: BonusDsaVisualizerType;
  visualizerTitle: string;
  visualizerSubtitle: string;
}

export const BONUS_DSA_PATTERNS: BonusDsaPattern[] = [
  {
    id: "intervals",
    badge: "SENIOR DSA · 01",
    name: "Intervals (Merge & Sweep Line)",
    tagline: "Sort ตามเวลาเริ่มต้นก่อนเสมอ แล้วค่อยผสานช่วงที่ซ้อนทับ",
    intuition:
      "โจทย์ช่วงเวลา (เช่น จองห้องประชุม, ตารางงาน) แทบทั้งหมดแก้ได้ง่ายขึ้นทันทีเมื่อ Sort ตามจุดเริ่มต้น (start) จากนั้นเทียบ start ของช่วงใหม่กับ end ของช่วงล่าสุด ถ้า start <= lastEnd แปลว่าซ้อนกัน -> อัปเดต end = max(lastEnd, currEnd)",
    whenToUse: [
      "รวมช่วงเวลาที่ทับซ้อนกัน (Merge Intervals)",
      "หาจำนวนห้องประชุมขั้นต่ำ (Meeting Rooms II — ใช้ Min-Heap เก็บ end time)",
      "แทรกหรือตัดช่วงเวลาที่ไม่ทับซ้อน (Insert / Non-overlapping Intervals)",
    ],
    complexity: {
      bruteForce: "O(n²)",
      optimized: "O(n log n) (จากการ Sort)",
      space: "O(n)",
    },
    templateCode: `function mergeIntervals(intervals: number[][]): number[][] {
  if (intervals.length <= 1) return intervals;
  intervals.sort((a, b) => a[0] - b[0]);

  const merged: number[][] = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = merged[merged.length - 1];
    const [start, end] = intervals[i];
    if (start <= last[1]) {
      last[1] = Math.max(last[1], end); // ซ้อนกัน -> ขยายขอบขวา
    } else {
      merged.push([start, end]);
    }
  }
  return merged;
}`,
    pitfalls: [
      "อย่าลืมใช้ Math.max(last[1], end) เพราะช่วงใหม่อาจถูกกลืนอยู่ข้างในช่วงเดิม (เช่น [1,10] กับ [2,5])",
      "เช็กกับผู้สัมภาษณ์ว่า [1,4] กับ [4,5] ถือว่าทับซ้อนกันไหม (<= หรือ <)",
    ],
    practiceLinks: [
      {
        title: "56. Merge Intervals",
        url: "https://leetcode.com/problems/merge-intervals/",
        difficulty: "Medium",
      },
      {
        title: "57. Insert Interval",
        url: "https://leetcode.com/problems/insert-interval/",
        difficulty: "Medium",
      },
    ],
    visualizerType: "intervals",
    visualizerTitle: "Merge Intervals — ผสานช่วงเวลาที่ซ้อนทับทีละช่วง",
    visualizerSubtitle:
      "เรียงลำดับตามจุดเริ่มต้นแล้วตรวจสอบว่า start <= lastEnd เพื่อรวมช่วงเข้าด้วยกัน",
  },
  {
    id: "union-find",
    badge: "SENIOR DSA · 02",
    name: "Union-Find (Disjoint Set Union · DSU)",
    tagline: "รวมกลุ่ม & เช็กว่าอยู่กลุ่มเดียวกันไหมในเกือบ O(1)",
    intuition:
      "แทนที่จะรัน BFS/DFS ซ้ำทุกครั้งที่มีเส้นเชื่อมใหม่ DSU เก็บ parent[] ของแต่ละโหนดพร้อม 2 ท่าไม้ตายคือ Path Compression (บีบสายให้ชี้ตรงไปที่ root) และ Union by Rank ทำให้ find/union เร็วระดับ O(α(n)) ≈ O(1)",
    whenToUse: [
      "นับจำนวน Connected Components ในกราฟที่เส้นเชื่อมทยอยเข้ามา (Dynamic Connectivity)",
      "ตรวจจับ Cycle ใน Undirected Graph (เช่น Redundant Connection)",
      "รวมบัญชีผู้ใช้ที่มีอีเมลซ้ำกัน (Accounts Merge) หรือ Kruskal's MST",
    ],
    complexity: {
      bruteForce: "O(E · (V + E))",
      optimized: "O(E · α(V)) ≈ O(E)",
      space: "O(V)",
    },
    templateCode: `class UnionFind {
  parent: number[];
  rank: number[];
  components: number;

  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array(n).fill(1);
    this.components = n;
  }

  find(x: number): number {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]); // Path Compression
    }
    return this.parent[x];
  }

  union(a: number, b: number): boolean {
    const ra = this.find(a), rb = this.find(b);
    if (ra === rb) return false; // อยู่กลุ่มเดียวกันอยู่แล้ว (Cycle!)
    if (this.rank[ra] < this.rank[rb]) this.parent[ra] = rb;
    else if (this.rank[ra] > this.rank[rb]) this.parent[rb] = ra;
    else { this.parent[rb] = ra; this.rank[ra]++; }
    this.components--;
    return true;
  }
}`,
    pitfalls: [
      "ห้ามเช็ก parent[a] === parent[b] ตรงๆ ต้องเรียก find(a) === find(b) เสมอ",
      "ถ้า union(a, b) คืนค่า false แปลว่าเส้นเชื่อมนี้สร้าง Cycle ใน Undirected Graph",
    ],
    practiceLinks: [
      {
        title: "684. Redundant Connection",
        url: "https://leetcode.com/problems/redundant-connection/",
        difficulty: "Medium",
      },
      {
        title: "721. Accounts Merge",
        url: "https://leetcode.com/problems/accounts-merge/",
        difficulty: "Medium",
      },
    ],
    visualizerType: "union-find",
    visualizerTitle: "Union-Find — รวมโหนดเข้ากลุ่มและลดจำนวน Components",
    visualizerSubtitle:
      "สังเกตการเชื่อม Edge ทีละเส้นและการอัปเดตตัวแทนกลุ่ม (Root) พร้อมตรวจจับ Cycle",
  },
  {
    id: "trie",
    badge: "SENIOR DSA · 03",
    name: "Trie (Prefix Tree)",
    tagline: "ค้นหาคำนำหน้า (Autocomplete) ใน O(L) โดยไม่ขึ้นกับจำนวนคำทั้งหมด",
    intuition:
      "Trie แตกคำออกเป็นโหนดทีละตัวอักษร ทำให้คำที่ขึ้นต้นเหมือนกัน (เช่น app, apple, apply) แชร์เส้นทางร่วมกัน ค้นหา prefix ได้เร็วเท่าความยาวคำ L แทนที่จะต้องสแกนทุกคำในพจนานุกรม",
    whenToUse: [
      "ระบบ Search Autocomplete / Typeahead (เชื่อมโยงกับ System Design ด้วย!)",
      "ค้นหาคำหลายคำพร้อมกันใน Grid (Word Search II) หรือเช็ก Prefix",
      "Wildcard Search (เช่นค้นหา b.d โดยจุดแทนตัวอักษรใดก็ได้)",
    ],
    complexity: {
      bruteForce: "O(N · L) ต่อการค้นหา 1 ครั้ง",
      optimized: "O(L) ต่อการ insert/search",
      space: "O(N · L) (แชร์ prefix ร่วมกัน)",
    },
    templateCode: `class TrieNode {
  children = new Map<string, TrieNode>();
  isEnd = false;
}

class Trie {
  root = new TrieNode();

  insert(word: string): void {
    let curr = this.root;
    for (const ch of word) {
      if (!curr.children.has(ch)) curr.children.set(ch, new TrieNode());
      curr = curr.children.get(ch)!;
    }
    curr.isEnd = true;
  }

  startsWith(prefix: string): boolean {
    let curr = this.root;
    for (const ch of prefix) {
      if (!curr.children.has(ch)) return false;
      curr = curr.children.get(ch)!;
    }
    return true;
  }
}`,
    pitfalls: [
      "อย่าลืมเช็ก isEnd สำหรับ search(word) เต็มคำ (ต่างจาก startsWith ที่ไม่จำเป็นต้อง isEnd === true)",
      "ใช้ Map<string, TrieNode> ใน TypeScript จะสะอาดและรองรับ Unicode ได้ดีกว่า Array ขนาด 26",
    ],
    practiceLinks: [
      {
        title: "208. Implement Trie (Prefix Tree)",
        url: "https://leetcode.com/problems/implement-trie-prefix-tree/",
        difficulty: "Medium",
      },
      {
        title: "212. Word Search II",
        url: "https://leetcode.com/problems/word-search-ii/",
        difficulty: "Hard",
      },
    ],
    visualizerType: "trie",
    visualizerTitle: 'Trie — แชร์เส้นทางคำว่า "app", "apt" และค้นหา Prefix',
    visualizerSubtitle:
      "ดูการเดินตามกิ่งทีละตัวอักษรจาก Root และการติดธง isEnd เมื่อจบคำ",
  },
  {
    id: "dijkstra",
    badge: "SENIOR DSA · 04",
    name: "Dijkstra's Shortest Path",
    tagline: "หาเส้นทางสั้นสุดในกราฟที่มีน้ำหนัก (Non-negative Weights) ด้วย Min-Heap",
    intuition:
      "BFS ธรรมดาใช้ได้เฉพาะกราฟที่ทุกเส้นหนักเท่ากัน (1) แต่เมื่อแต่ละเส้นมีระยะทาง/เวลาไม่เท่ากัน เราใช้ Min-Heap หยิบโหนดที่ 'ระยะสะสมสั้นที่สุดตอนนี้' ออกมาขยายเพื่อนบ้าน (Relaxation) เสมอ",
    whenToUse: [
      "หาเวลาส่งสัญญาณสั้นสุดในเครือข่าย (Network Delay Time)",
      "หาเส้นทางค่าใช้จ่าย/ความพยายามต่ำสุดใน Grid (Path With Minimum Effort)",
      "กราฟที่มีน้ำหนักเป็นบวก (>= 0) เท่านั้น",
    ],
    complexity: {
      bruteForce: "O(V²)",
      optimized: "O((V + E) log V)",
      space: "O(V + E)",
    },
    templateCode: `function dijkstra(n: number, adj: [number, number][][], start: number): number[] {
  const dist = new Array(n).fill(Infinity);
  dist[start] = 0;
  // pq เก็บ [distance, node] เรียงจาก distance น้อยสุด
  const pq = new MinPriorityQueue<[number, number]>(([d]) => d);
  pq.enqueue([0, start]);

  while (!pq.isEmpty()) {
    const [d, u] = pq.dequeue();
    if (d > dist[u]) continue; // ข้ามข้อมูลเก่าใน Heap (Lazy Deletion)
    for (const [v, weight] of adj[u]) {
      if (d + weight < dist[v]) {
        dist[v] = d + weight;
        pq.enqueue([dist[v], v]);
      }
    }
  }
  return dist;
}`,
    pitfalls: [
      "บรรทัด `if (d > dist[u]) continue;` สำคัญมากเพื่อป้องกันการประมวลผลโหนดเดิมซ้ำจนช้า",
      "Dijkstra ใช้ไม่ได้กับเส้นเชื่อมน้ำหนักติดลบ (ถ้ามีน้ำหนักติดลบต้องใช้ Bellman-Ford)",
    ],
    practiceLinks: [
      {
        title: "743. Network Delay Time",
        url: "https://leetcode.com/problems/network-delay-time/",
        difficulty: "Medium",
      },
      {
        title: "1631. Path With Minimum Effort",
        url: "https://leetcode.com/problems/path-with-minimum-effort/",
        difficulty: "Medium",
      },
    ],
    visualizerType: "dijkstra",
    visualizerTitle: "Dijkstra — ขยายเส้นทางสั้นสุดจากโหนด A ไปทุกโหนด",
    visualizerSubtitle:
      "หยิบโหนดที่ระยะทางสั้นที่สุดออกจาก Min-Heap แล้วอัปเดตระยะทางเพื่อนบ้าน (Edge Relaxation)",
  },
  {
    id: "dp-2d",
    badge: "SENIOR DSA · 05",
    name: "2D Dynamic Programming (Grid & Subsequence)",
    tagline: "ขยายตารางจาก 1 มิติเป็น 2 มิติ `dp[r][c]` สำหรับ 2 ตัวแปรที่เปลี่ยนพร้อมกัน",
    intuition:
      "เมื่อสถานะของปัญหาย่อยขึ้นอยู่กับ 2 มิติ (เช่น พิกัด (r, c) ใน Grid, หรือ index i ของสตริง A กับ index j ของสตริง B ใน LCS/Edit Distance) เราสร้างตาราง 2D แล้วเติมค่าจากช่องบนและช่องซ้าย",
    whenToUse: [
      "นับเส้นทางหรือหาผลรวมน้อยสุดใน Grid (Unique Paths, Minimum Path Sum)",
      "เปรียบเทียบสตริง 2 เส้น (Longest Common Subsequence, Edit Distance)",
      "โจทย์ Knapsack (เลือกของชิ้นที่ i ด้วยน้ำหนักที่เหลือ w)",
    ],
    complexity: {
      bruteForce: "O(2^(R+C))",
      optimized: "O(R × C)",
      space: "O(R × C) -> ลดเหลือ O(C) ได้ด้วย 1 แถว",
    },
    templateCode: `function uniquePaths(m: number, n: number): number {
  const dp = Array.from({ length: m }, () => new Array<number>(n).fill(1));

  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      // มาถึงช่อง (r, c) ได้จากช่องด้านบน (r-1, c) หรือช่องด้านซ้าย (r, c-1)
      dp[r][c] = dp[r - 1][c] + dp[r][c - 1];
    }
  }
  return dp[m - 1][n - 1];
}`,
    pitfalls: [
      "เช็ก Base Case ของแถวแรก (r = 0) และคอลัมน์แรก (c = 0) ให้ชัวร์ (เช่น ถ้ามีสิ่งกีดขวาง ช่องที่เหลือด้านหลังจะเป็น 0)",
      "ถ้าผู้สัมภาษณ์ถามเรื่อง Space Optimization ให้ตอบว่าเก็บแค่ 1D array ขนาด n แล้วอัปเดตทับทีละแถวได้ (O(n) Space)",
    ],
    practiceLinks: [
      {
        title: "62. Unique Paths",
        url: "https://leetcode.com/problems/unique-paths/",
        difficulty: "Medium",
      },
      {
        title: "1143. Longest Common Subsequence",
        url: "https://leetcode.com/problems/longest-common-subsequence/",
        difficulty: "Medium",
      },
    ],
    visualizerType: "dp-2d",
    visualizerTitle: "2D DP Grid — Unique Paths (3 × 4)",
    visualizerSubtitle:
      "เติมค่าตาราง 2 มิติด้วยสูตร dp[r][c] = dp[r-1][c] + dp[r][c-1]",
  },
];
