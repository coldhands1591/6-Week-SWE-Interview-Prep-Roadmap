export interface DsaPatternDetail {
  id: string;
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
}

export interface WeekDsaGuide {
  week: string;
  title: string;
  summary: string;
  visualizerType:
    | "two-pointers"
    | "sliding-window"
    | "binary-search"
    | "tree-bfs"
    | "grid-bfs"
    | "dp-table";
  visualizerTitle: string;
  visualizerSubtitle: string;
  patterns: DsaPatternDetail[];
}

export const DSA_GUIDES: Record<string, WeekDsaGuide> = {
  "01": {
    week: "01",
    title: "Hashmap / Frequency Counter & Two Pointers",
    summary:
      "สองเทคนิคพื้นฐานที่ออกสอบบ่อยที่สุดในรอบ Coding Screening ใช้เปลี่ยนโค้ดซ้อนลูป O(n²) ให้เหลือเพียง O(n)",
    visualizerType: "two-pointers",
    visualizerTitle: "Two Pointers — ค้นหาคู่ตัวเลขผลรวมเท่ากับ Target",
    visualizerSubtitle:
      "สังเกตการขยับตัวชี้ L (ซ้าย) และ R (ขวา) เข้าหากันบน Sorted Array โดยไม่ต้องวนลูปซ้อน",
    patterns: [
      {
        id: "hashmap",
        name: "Hashmap / Frequency Counter",
        tagline: "แลกพื้นที่ O(n) เพื่อค้นหาข้อมูลใน O(1)",
        intuition:
          "แทนที่จะวนลูปเช็กซ้ำว่า 'เคยเจอค่านี้หรือยัง' หรือ 'มีกี่ตัว' เราเก็บค่าที่เคยผ่านมาแล้วลงใน Map/Set ทำให้ตรวจสอบ complement (เช่น target - num) ได้ทันทีใน O(1)",
        whenToUse: [
          "โจทย์ถามหาคู่ตัวเลขที่รวมกันได้ค่าหนึ่ง (Two Sum)",
          "เช็กความถี่ตัวอักษร/คำ เช่น Anagram, Group Anagrams",
          "เช็กข้อมูลซ้ำ (Duplicate) หรือจำ index ล่าสุดที่เจอ",
        ],
        complexity: {
          bruteForce: "O(n²)",
          optimized: "O(n)",
          space: "O(n)",
        },
        templateCode: `function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need)!, i];
    }
    seen.set(nums[i], i);
  }
  return [];
}`,
        pitfalls: [
          "ระวังการใช้ element ตัวเดิมซ้ำ (ควรเช็ก seen ก่อนค่อย set ค่าปัจจุบัน)",
          "ถ้าโจทย์ไม่เรียงลำดับและต้องการ index เดิม ให้ใช้ Hashmap แทนการ Sort",
        ],
      },
      {
        id: "two-pointers",
        name: "Two Pointers (Converging)",
        tagline: "บีบขอบเขตจากซ้าย-ขวาเข้าหากันแบบ O(1) Space",
        intuition:
          "เมื่อ Array เรียงลำดับแล้ว (หรือมีสมบัติที่ตัดตัวเลือกทิ้งได้อย่างมีทิศทาง) เราวางตัวชี้ซ้าย L และขวา R แล้วตัดสินใจขยับฝั่งที่ทำให้เข้าใกล้คำตอบมากขึ้นทีละก้าว",
        whenToUse: [
          "Array เรียงลำดับแล้ว และต้องการหาคู่/สามตัว (Two Sum II, 3Sum)",
          "เช็ก Palindrome จากหัว-ท้ายเข้าหากัน",
          "โจทย์พื้นที่มากสุด เช่น Container With Most Water",
        ],
        complexity: {
          bruteForce: "O(n²)",
          optimized: "O(n)",
          space: "O(1)",
        },
        templateCode: `function twoSumSorted(nums: number[], target: number): [number, number] | null {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;      // ผลรวมน้อยไป -> ขยับซ้ายเพิ่มค่า
    else right--;                  // ผลรวมมากไป -> ขยับขวาลดค่า
  }
  return null;
}`,
        pitfalls: [
          "เงื่อนไขลูปต้องเป็น left < right (ไม่ใช่ <=) ถ้าโจทย์ห้ามใช้ตัวเดียวกันซ้ำ",
          "โจทย์ 3Sum อย่าลืม skip ค่าซ้ำทั้งตัวหลักและตอนขยับ left/right",
        ],
      },
    ],
  },

  "02": {
    week: "02",
    title: "Sliding Window & Fast & Slow Pointers",
    summary:
      "เทคนิคจัดการช่วงข้อมูลต่อเนื่อง (Subarray / Substring) และการตรวจจับวงรอบ (Cycle) ใน Linked List",
    visualizerType: "sliding-window",
    visualizerTitle: "Sliding Window — Longest Substring Without Repeating",
    visualizerSubtitle:
      "ขยายขอบขวา R เพื่อรับตัวอักษรใหม่ และหดขอบซ้าย L เมื่อเจอตัวอักษรซ้ำ",
    patterns: [
      {
        id: "sliding-window",
        name: "Sliding Window (Dynamic / Fixed)",
        tagline: "ขยายขวาเพื่อเก็บข้อมูล หดซ้ายเมื่อเงื่อนไขพัง",
        intuition:
          "แทนที่จะเริ่มนับ subarray ใหม่ทุกครั้งที่ตำแหน่งเริ่มต้นเปลี่ยน เราใช้กรอบหน้าต่าง [L..R] เลื่อนไปข้างหน้าเรื่อยๆ โดยแต่ละ element ถูกเพิ่มและลบอย่างมาก 1 ครั้ง รวมเป็น O(n)",
        whenToUse: [
          'เจอคำว่า "contiguous subarray", "longest substring", "shortest window"',
          "ต้องการค่าสูงสุด/ต่ำสุด หรือความยาวของช่วงที่ผ่านเงื่อนไข",
        ],
        complexity: {
          bruteForce: "O(n²) หรือ O(n³)",
          optimized: "O(n)",
          space: "O(k) (ขนาด Set/Map)",
        },
        templateCode: `function lengthOfLongestSubstring(s: string): number {
  const window = new Set<string>();
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    while (window.has(s[right])) {
      window.delete(s[left]);
      left++;
    }
    window.add(s[right]);
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
        pitfalls: [
          "ความยาวหน้าต่างคือ right - left + 1 (อย่าลืม +1)",
          "อัปเดตคำตอบหลังหด window ให้กลับมา valid แล้วเสมอ",
        ],
      },
      {
        id: "fast-slow",
        name: "Fast & Slow Pointers (Floyd's Cycle)",
        tagline: "เต่าเดิน 1 ก้าว กระต่ายเดิน 2 ก้าว",
        intuition:
          "ถ้า Linked List มีวงรอบ (Cycle) ตัวชี้ fast ที่เดินเร็วกว่าจะวนกลับมาชน slow แน่นอน แต่ถ้าไม่มีวงรอบ fast จะถึง null ก่อน ใช้หาจุดกึ่งกลาง Linked List ได้ด้วย",
        whenToUse: [
          "ตรวจจับ Cycle ใน Linked List หรือตรวจจับจุดเริ่มต้นของ Cycle",
          "หาโหนดตรงกลางของ Linked List ในรอบเดียว (One-pass)",
        ],
        complexity: {
          bruteForce: "O(n) Time, O(n) Space (ใช้ Set)",
          optimized: "O(n)",
          space: "O(1)",
        },
        templateCode: `function hasCycle(head: ListNode | null): boolean {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`,
        pitfalls: [
          "ต้องเช็กทั้ง fast !== null และ fast.next !== null ก่อนขยับ fast.next.next",
          "กรณี List ว่างหรือมี 1 โหนดต้องไม่พัง (Null safety)",
        ],
      },
    ],
  },

  "03": {
    week: "03",
    title: "Stack / Monotonic Stack & Binary Search",
    summary:
      "จัดการโครงสร้างซ้อนกัน (LIFO) การหาตัวที่มากกว่า/น้อยกว่าถัดไป และการตัดพื้นที่ค้นหาทีละครึ่ง",
    visualizerType: "binary-search",
    visualizerTitle: "Binary Search — ตัดพื้นที่ค้นหาทีละครึ่งใน O(log n)",
    visualizerSubtitle:
      "เปรียบเทียบค่าที่ตำแหน่ง mid กับ target แล้วตัดฝั่งที่เป็นไปไม่ได้ทิ้งทันที",
    patterns: [
      {
        id: "monotonic-stack",
        name: "Stack & Monotonic Stack",
        tagline: "จำสิ่งที่ 'รอคำตอบ' ไว้บนยอดกอง (LIFO)",
        intuition:
          "Stack เหมาะกับของที่เปิด-ปิดเป็นคู่ ส่วน Monotonic Stack จะรักษาค่าใน stack ให้เรียงจากมากไปน้อย (หรือน้อยไปมาก) เมื่อเจอค่าใหม่ที่ทำลายลำดับ แปลว่าเราเจอ 'Next Greater/Smaller Element' ของตัวที่ pop ออกมาแล้ว",
        whenToUse: [
          "เช็กวงเล็บสมดุล (Valid Parentheses), แปลง Expression",
          "หา 'Next Greater Element' หรือจำนวนวันที่รออุณหภูมิสูงขึ้น (Daily Temperatures)",
        ],
        complexity: {
          bruteForce: "O(n²)",
          optimized: "O(n)",
          space: "O(n)",
        },
        templateCode: `function dailyTemperatures(temps: number[]): number[] {
  const ans = new Array(temps.length).fill(0);
  const stack: number[] = []; // เก็บ index ที่ยังรอวันที่อุ่นกว่า

  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const prevIdx = stack.pop()!;
      ans[prevIdx] = i - prevIdx;
    }
    stack.push(i);
  }
  return ans;
}`,
        pitfalls: [
          "เก็บ index ลงใน stack แทนค่าจริง จะคำนวณระยะห่างและเข้าถึงค่าได้พร้อมกัน",
          "แต่ละ element ถูก push และ pop อย่างมาก 1 ครั้ง จึงเป็น O(n) ไม่ใช่ O(n²)",
        ],
      },
      {
        id: "binary-search",
        name: "Binary Search (Array & Answer Space)",
        tagline: "ตัดครึ่งทุกก้าว ลด 1,000,000 เหลือแค่ 20 ครั้ง",
        intuition:
          "ทุกครั้งที่มีสมบัติ Monotonic (ฝั่งซ้าย False ทั้งหมด ฝั่งขวา True ทั้งหมด หรือข้อมูลเรียงแล้ว) เราสามารถเช็กจุดกึ่งกลาง mid เพื่อตัดครึ่งหนึ่งทิ้งได้ทันที",
        whenToUse: [
          "ค้นหาใน Sorted Array หรือ Rotated Sorted Array",
          "โจทย์ 'ค่าต่ำสุดที่เป็นไปได้' / 'ความเร็วต่ำสุดที่กินทัน' (Koko Eating Bananas)",
        ],
        complexity: {
          bruteForce: "O(n)",
          optimized: "O(log n)",
          space: "O(1)",
        },
        templateCode: `function binarySearch(nums: number[], target: number): number {
  let low = 0;
  let high = nums.length - 1;

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
        pitfalls: [
          "ใช้ low + Math.floor((high - low) / 2) กัน overflow ในภาษาที่มี int32",
          "ระวัง Infinite Loop ตอนขยับ low/high ให้แน่ใจว่าช่วงแคบลงทุกครั้ง",
        ],
      },
    ],
  },

  "04": {
    week: "04",
    title: "Linked List Reversal & Tree BFS / DFS",
    summary:
      "สลับทิศทาง Pointer ใน Linked List แบบ In-place และเดินสำรวจต้นไม้ทั้งแนวกว้าง (BFS) และแนวลึก (DFS)",
    visualizerType: "tree-bfs",
    visualizerTitle: "Binary Tree — เปรียบเทียบการเดินแบบ BFS (Queue) vs DFS",
    visualizerSubtitle:
      "สลับโหมดดูลำดับการเยี่ยมชมโหนดทีละชั้น (Level Order) กับแบบลงลึก (Pre-order DFS)",
    patterns: [
      {
        id: "linked-list-reversal",
        name: "In-place Linked List Reversal",
        tagline: "เก็บ next ก่อน แล้วค่อยกลับหัวลูกศรชี้ไป prev",
        intuition:
          "ใช้ 3 ตัวชี้ prev, curr, next: ก่อนจะเปลี่ยน curr.next ให้ชี้กลับไป prev ต้องเซฟ curr.next ไว้ในตัวแปรชั่วคราวก่อน ไม่อย่างนั้นจะทำโหนดที่เหลือหายทันที",
        whenToUse: [
          "กลับด้าน Linked List ทั้งเส้น หรือกลับเฉพาะช่วง [left..right]",
          "เช็ก Palindrome Linked List ด้วย O(1) Space",
        ],
        complexity: {
          bruteForce: "O(n) Time, O(n) Space (คัดลอกลง Array)",
          optimized: "O(n)",
          space: "O(1)",
        },
        templateCode: `function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let curr = head;

  while (curr !== null) {
    const nextTemp = curr.next; // 1. เซฟโหนดถัดไป
    curr.next = prev;           // 2. กลับลูกศร
    prev = curr;                // 3. เลื่อน prev
    curr = nextTemp;            // 4. เลื่อน curr
  }
  return prev;
}`,
        pitfalls: [
          "ค่าที่ return ตอนจบคือ prev (ไม่ใช่ curr เพราะ curr จะกลายเป็น null)",
          "ฝึกวาดกล่องและลูกศรบนกระดาษ/Excalidraw ทุกครั้งที่มีการต่อโหนด",
        ],
      },
      {
        id: "tree-traversal",
        name: "Tree BFS (Level Order) & DFS (Recursion)",
        tagline: "BFS ใช้ Queue เดินทีละชั้น · DFS ใช้ Recursion เจาะทีละกิ่ง",
        intuition:
          "โจทย์ที่สนใจ 'ระดับชั้น (Level)' หรือระยะใกล้สุดจาก Root ให้ใช้ BFS (Queue) ส่วนโจทย์ที่ต้องรวมคำตอบจากลูกซ้าย-ขวา (เช่น ความสูง, LCA, Path Sum) ให้ใช้ DFS Recursion",
        whenToUse: [
          "BFS: Level Order Traversal, Right Side View, หาความลึกที่สั้นที่สุด",
          "DFS: Max Depth, Validate BST, Lowest Common Ancestor (LCA)",
        ],
        complexity: {
          bruteForce: "—",
          optimized: "O(n) (เยี่ยมชมทุกโหนด 1 ครั้ง)",
          space: "O(h) สำหรับ DFS, O(w) สำหรับ BFS",
        },
        templateCode: `function levelOrder(root: TreeNode | null): number[][] {
  if (!root) return [];
  const result: number[][] = [];
  const queue: TreeNode[] = [root];

  while (queue.length > 0) {
    const levelSize = queue.length; // ล็อกจำนวนโหนดของชั้นนี้
    const level: number[] = [];
    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift()!;
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}`,
        pitfalls: [
          "ใน BFS ต้องเก็บ const levelSize = queue.length ไว้ก่อนเข้า for loop เสมอ",
          "ใน DFS อย่าลืม Base Case (if (!node) return ...) เป็นบรรทัดแรก",
        ],
      },
    ],
  },

  "05": {
    week: "05",
    title: "Graph BFS / DFS & Heap / Priority Queue",
    summary:
      "สำรวจกราฟ/เมทริกซ์ 2 มิติโดยไม่วนลูปซ้ำ และการคัดเลือก Top K อย่างรวดเร็วด้วย Heap",
    visualizerType: "grid-bfs",
    visualizerTitle: "Graph Grid BFS — Number of Islands (Flood Fill)",
    visualizerSubtitle:
      "ดูคลื่น BFS ขยายจากเซลล์แผ่นดิน (1) ไปยังเพื่อนบ้าน 4 ทิศ พร้อมทำเครื่องหมาย visited",
    patterns: [
      {
        id: "graph-traversal",
        name: "Graph BFS / DFS & Topological Sort",
        tagline: "กราฟต่างจาก Tree ตรงที่ 'มี Cycle ได้' ต้องมี visited เสมอ",
        intuition:
          "เมทริกซ์ 2 มิติ (Grid) ก็คือกราฟชนิดหนึ่งที่แต่ละช่องมีเพื่อนบ้าน 4 ทิศ (บน ล่าง ซ้าย ขวา) ส่วนโจทย์ที่มีลำดับก่อน-หลัง (Dependencies เช่น Course Schedule) ให้ใช้ Kahn's Algorithm (Indegree + Queue)",
        whenToUse: [
          "นับจำนวนเกาะ (Number of Islands), หาทางสั้นสุดใน Grid (Shortest Path)",
          "เช็กว่าเรียนวิชาครบได้ไหม / หาลำดับงาน (Topological Sort)",
        ],
        complexity: {
          bruteForce: "—",
          optimized: "O(V + E) หรือ O(R × C)",
          space: "O(V + E) หรือ O(R × C)",
        },
        templateCode: `const DIRS = [[1,0], [-1,0], [0,1], [0,-1]];

function bfsIsland(grid: string[][], startR: number, startC: number) {
  const queue: [number, number][] = [[startR, startC]];
  grid[startR][startC] = "0"; // mark visited ทันทีตอน enqueue!

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    for (const [dr, dc] of DIRS) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < grid.length && nc >= 0 && nc < grid[0].length && grid[nr][nc] === "1") {
        grid[nr][nc] = "0";
        queue.push([nr, nc]);
      }
    }
  }
}`,
        pitfalls: [
          "สำคัญมาก: ต้อง mark visited 'ตอนใส่เข้า Queue' ไม่ใช่ตอนดึงออก ไม่งั้นจะใส่โหนดเดิมซ้ำจน TLE/MLE",
          "เช็กขอบเขต (0 <= nr < rows && 0 <= nc < cols) ก่อนเข้าถึง grid[nr][nc] เสมอ",
        ],
      },
      {
        id: "heap-priority-queue",
        name: "Heap / Priority Queue (Top K)",
        tagline: "รักษาเฉพาะผู้ชนะ K อันดับแรกใน O(n log k)",
        intuition:
          "ถ้าต้องการแค่ K อันดับที่มากที่สุด ไม่จำเป็นต้อง Sort ทั้งหมด O(n log n) — ใช้ Min-Heap ขนาด K ถ้ามีตัวใหม่ใหญ่กว่ายอด Heap ก็โยนยอดทิ้งแล้วใส่ตัวใหม่แทน",
        whenToUse: [
          "Top K Frequent Elements, Kth Largest Element",
          "Merge K Sorted Lists, หาค่า Median จาก Data Stream (Two Heaps)",
        ],
        complexity: {
          bruteForce: "O(n log n) (Sort ทั้งหมด)",
          optimized: "O(n log k)",
          space: "O(k)",
        },
        templateCode: `// แนวคิด Min-Heap ขนาด K สำหรับหา Kth Largest Element
// (ในภาษา JS/TS สัมภาษณ์สามารถอธิบาย API ของ MinHeap ได้)
function findKthLargest(nums: number[], k: number): number {
  const minHeap = new MinPriorityQueue<number>();
  for (const num of nums) {
    minHeap.enqueue(num);
    if (minHeap.size() > k) {
      minHeap.dequeue(); // ตัดตัวที่เล็กสุดทิ้ง เหลือเฉพาะ Top K
    }
  }
  return minHeap.front();
}`,
        pitfalls: [
          "หา K ตัวที่ 'มากที่สุด' ให้ใช้ 'Min-Heap' (เพื่อดีดตัวเล็กสุดทิ้งได้ใน O(log k))",
          "JavaScript/TypeScript ไม่มี Built-in Heap — ควรแจ้งผู้สัมภาษณ์ว่าจะสมมติคลาส MinHeap หรือเขียนแบบย่อ",
        ],
      },
    ],
  },

  "06": {
    week: "06",
    title: "Dynamic Programming (พื้นฐาน) & Backtracking",
    summary:
      "จำคำตอบของปัญหาย่อยเพื่อไม่คำนวณซ้ำ (DP) และสำรวจทางเลือกทั้งหมดแบบ Decision Tree (Backtracking)",
    visualizerType: "dp-table",
    visualizerTitle: "1D Dynamic Programming — Climbing Stairs (ตาราง DP)",
    visualizerSubtitle:
      "สังเกตการคำนวณ dp[i] = dp[i-1] + dp[i-2] จากปัญหาย่อยที่คำนวณเก็บไว้แล้ว",
    patterns: [
      {
        id: "dynamic-programming",
        name: "1D / 2D Dynamic Programming",
        tagline: "แตกเป็น Subproblem + จำผลลัพธ์ (Memoization / Tabulation)",
        intuition:
          "DP คือการไม่แก้ปัญหาย่อยเดิมซ้ำสอง เริ่มคิดจาก 3 คำถามเสมอ: 1) State `dp[i]` แทนความหมายอะไร? 2) Base Case คืออะไร? 3) Transition Formula เชื่อมจากสถานะก่อนหน้ายังไง?",
        whenToUse: [
          "ถามหา 'จำนวนวิธีทั้งหมด' (Climbing Stairs, Unique Paths)",
          "ถามหา 'ค่าต่ำสุด/สูงสุด' ที่มีการตัดสินใจซ้ำซ้อน (Coin Change, House Robber)",
        ],
        complexity: {
          bruteForce: "O(2ⁿ) (Recursion เปล่า)",
          optimized: "O(n) (หรือ O(n × amount))",
          space: "O(n) -> ลดได้ถึง O(1) ในหลายโจทย์",
        },
        templateCode: `function climbStairs(n: number): number {
  if (n <= 2) return n;
  const dp = new Array<number>(n + 1).fill(0);
  dp[1] = 1; // ก้าวขึ้นขั้นที่ 1 ได้ 1 วิธี
  dp[2] = 2; // ก้าวขึ้นขั้นที่ 2 ได้ 2 วิธี (1+1 หรือ 2)

  for (let i = 3; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
}`,
        pitfalls: [
          "ถ้าคิดแบบ Bottom-up (ตาราง) ไม่ออกในห้องสัมภาษณ์ ให้เขียน Recursion + Memoization (Top-down) ก่อนได้เลย!",
          "เช็กขนาด Array (n + 1) และค่าเริ่มต้น (เช่น Infinity สำหรับโจทย์หาค่าน้อยสุดอย่าง Coin Change)",
        ],
      },
      {
        id: "backtracking",
        name: "Backtracking (Decision Tree)",
        tagline: "เลือก (Choose) -> ลงลึก (Explore) -> ถอยกลับ (Unchoose)",
        intuition:
          "ใช้เมื่อโจทย์ต้องการ 'คำตอบทั้งหมดที่เป็นไปได้' (All Subsets, Permutations, Combinations) เราจะลองใส่ตัวเลือกลงใน path ปัจจุบัน เรียก recursive แล้ว pop ออกเพื่อไปลองทางเลือกอื่น",
        whenToUse: [
          "สร้าง Subsets, Permutations, Combination Sum",
          "จัดวางเงื่อนไข เช่น N-Queens, Word Search ใน Grid",
        ],
        complexity: {
          bruteForce: "—",
          optimized: "O(n · 2ⁿ) สำหรับ Subsets / O(n · n!) สำหรับ Permutations",
          space: "O(n) (ความลึกของ Recursion Stack)",
        },
        templateCode: `function subsets(nums: number[]): number[][] {
  const result: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number) {
    result.push([...path]); // ต้อง clone array เสมอ!
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);   // 1. Choose
      backtrack(i + 1);     // 2. Explore
      path.pop();           // 3. Unchoose (Backtrack)
    }
  }

  backtrack(0);
  return result;
}`,
        pitfalls: [
          "ห้าม push(path) ตรงๆ ต้องคัดลอกเป็น [...path] ไม่งั้นคำตอบทั้งหมดจะกลายเป็น array ว่างตอนจบ!",
          "แยกให้ออกระหว่าง Subsets/Combinations (ส่ง i + 1) กับ Permutations (ใช้ used[] เช็ก)",
        ],
      },
    ],
  },
};

export const DSA_GUIDE_LIST = Object.values(DSA_GUIDES);
