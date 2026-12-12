export type SkillCategoryKey = 'all' | 'languages' | 'frameworks' | 'databases' | 'ml' | 'tools';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategoryKey, 'all'>;
  tagline: string;
  relatedProjectSlugs: string[];
}

export interface SkillGroup {
  key: Exclude<SkillCategoryKey, 'all'>;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface PrepTopicItem {
  topic: string;
  summary: string;
  keyTakeaway: string;
}

export interface PrepTopicGroup {
  id: string;
  title: string;
  subtitle: string;
  items: PrepTopicItem[];
}

export type HighFreqCategory = 'all' | 'dsa' | 'frontend' | 'backend' | 'databases' | 'aiml';

export interface HighFreqQA {
  id: string;
  category: Exclude<HighFreqCategory, 'all'>;
  categoryLabel: string;
  question: string;
  answer: string;
  keyPoints: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    key: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used across systems, full-stack web apps, and ML pipelines.',
    skills: [
      {
        name: 'Python',
        category: 'languages',
        tagline: 'Computer vision, NLP, scientific computing & packaging',
        relatedProjectSlugs: ['gesture-presentation-controller', 'emogram', 'kalmanflow'],
      },
      {
        name: 'JavaScript / TypeScript',
        category: 'languages',
        tagline: 'Modern ES6+, async APIs & type-safe React',
        relatedProjectSlugs: ['studimi', 'livio', 'orbit', 'loadstream'],
      },
      {
        name: 'HTML5 & CSS3',
        category: 'languages',
        tagline: 'Semantic markup, Grid/Flexbox & fluid UI animations',
        relatedProjectSlugs: ['loadstream', 'livio', 'habitable-exoplanet-exploration'],
      },
    ],
  },
  {
    key: 'frameworks',
    title: 'Frameworks & Runtime',
    description: 'Production libraries and backend runtimes for responsive, scalable applications.',
    skills: [
      {
        name: 'React',
        category: 'frameworks',
        tagline: 'Component architecture, hooks, routing & state patterns',
        relatedProjectSlugs: ['studimi', 'layra', 'livio', 'orbit'],
      },
      {
        name: 'Node.js & Express',
        category: 'frameworks',
        tagline: 'REST APIs, middleware, JWT auth & telecom webhooks',
        relatedProjectSlugs: ['studimi', 'layra', 'ussd-transaction-system'],
      },
      {
        name: 'Vite & Framer Motion',
        category: 'frameworks',
        tagline: 'Fast asset bundling & GPU-accelerated page transitions',
        relatedProjectSlugs: ['orbit', 'layra'],
      },
    ],
  },
  {
    key: 'databases',
    title: 'Databases & Storage',
    description: 'Document and relational persistence with compound indexing and query optimization.',
    skills: [
      {
        name: 'MongoDB',
        category: 'databases',
        tagline: 'Schema modeling, aggregation pipelines & compound indexes',
        relatedProjectSlugs: ['studimi', 'layra', 'livio'],
      },
      {
        name: 'MySQL',
        category: 'databases',
        tagline: 'Normalized relational schemas, joins & ACID transactions',
        relatedProjectSlugs: ['ussd-transaction-system'],
      },
    ],
  },
  {
    key: 'ml',
    title: 'AI, ML & Computer Vision',
    description: 'Applied machine learning, real-time vision, signal filtering, and NLP.',
    skills: [
      {
        name: 'Machine Learning',
        category: 'ml',
        tagline: 'Classification, feature engineering & imbalanced metrics',
        relatedProjectSlugs: ['habitable-exoplanet-exploration', 'emogram', 'kalmanflow'],
      },
      {
        name: 'OpenCV & MediaPipe',
        category: 'ml',
        tagline: 'Real-time 21-keypoint hand tracking & frame pipelines',
        relatedProjectSlugs: ['gesture-presentation-controller'],
      },
      {
        name: 'NumPy & NLP',
        category: 'ml',
        tagline: 'Vectorized state estimation, TF-IDF & sentiment pipelines',
        relatedProjectSlugs: ['kalmanflow', 'emogram'],
      },
    ],
  },
  {
    key: 'tools',
    title: 'DevOps, APIs & Tooling',
    description: 'Version control, external APIs, cloud deployment, and developer workflows.',
    skills: [
      {
        name: 'Git & GitHub',
        category: 'tools',
        tagline: 'Branching workflows, PR reviews & repository hygiene',
        relatedProjectSlugs: ['studimi', 'layra', 'loadstream'],
      },
      {
        name: 'Vercel & Serverless',
        category: 'tools',
        tagline: 'Edge CDN routing, CI/CD & serverless API functions',
        relatedProjectSlugs: ['orbit', 'studimi', 'layra'],
      },
      {
        name: 'Twilio & NASA APIs',
        category: 'tools',
        tagline: 'USSD/SMS gateways & scientific REST/TAP data integration',
        relatedProjectSlugs: ['ussd-transaction-system', 'habitable-exoplanet-exploration'],
      },
    ],
  },
];

export const PREP_TOPIC_GROUPS: PrepTopicGroup[] = [
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    subtitle: 'High-frequency coding interview patterns & complexity intuition',
    items: [
      {
        topic: 'Sliding Window & Two Pointers',
        summary: 'Subarray/substring optimization reducing O(n²) brute force to linear O(n) scans.',
        keyTakeaway: 'Used in context-window truncation, rate limiters & stream buffering.',
      },
      {
        topic: 'Trees, Graphs & Traversals (BFS / DFS)',
        summary: 'Level-order shortest paths (BFS), cycle detection, topological sort & recursion.',
        keyTakeaway: 'Essential for dependency resolution, routing & hierarchical UI state.',
      },
      {
        topic: 'Hashing, Heaps & Dynamic Programming',
        summary: 'O(1) lookups, top-K priority queues, memoization & state-transition tables.',
        keyTakeaway: 'Know space-time trade-offs when optimizing latency-critical paths.',
      },
    ],
  },
  {
    id: 'system-design',
    title: 'System Design & Backend',
    subtitle: 'Scalability, reliability & distributed API concepts',
    items: [
      {
        topic: 'Load Balancing & Consistent Hashing',
        summary: 'L4 vs L7 routing, Round Robin, Least Connections & health-check failover.',
        keyTakeaway: 'Consistent hashing minimizes cache misses when backend nodes scale.',
      },
      {
        topic: 'Idempotency, Rate Limiting & Circuit Breakers',
        summary: 'Preventing duplicate writes on network retries and isolating failing downstreams.',
        keyTakeaway: 'Critical in payment/USSD gateways and third-party LLM API proxies.',
      },
      {
        topic: 'Database Indexing & Embedding vs Referencing',
        summary: 'Compound B-tree indexes, cursor pagination & MongoDB 16MB document bounds.',
        keyTakeaway: 'Always align index key order with equality -> sort -> range query predicates.',
      },
    ],
  },
  {
    id: 'frontend-security',
    title: 'Frontend & Web Security',
    subtitle: 'React internals, browser performance & auth hardening',
    items: [
      {
        topic: 'React Reconciliation, Hooks & AbortController',
        summary: 'Virtual DOM diffing, stable keys, memoization & cancelling stale async fetches.',
        keyTakeaway: 'Prevents race conditions during rapid filter/search transitions.',
      },
      {
        topic: 'JWT, HttpOnly Cookies, CORS & XSS/CSRF',
        summary: 'Stateless token verification, SameSite cookie flags & input sanitization.',
        keyTakeaway: 'Never store sensitive API keys or unguarded tokens in client bundles.',
      },
      {
        topic: 'Core Web Vitals & SPA Routing Rewrites',
        summary: 'Eliminating CLS with fixed aspect ratios, code-splitting & vercel.json rewrites.',
        keyTakeaway: 'Square 1:1 / fixed-aspect media frames keep grid layout shifts at zero.',
      },
    ],
  },
  {
    id: 'aiml-prep',
    title: 'AI, ML & Data Foundations',
    subtitle: 'Model evaluation, NLP trade-offs & state estimation math',
    items: [
      {
        topic: 'Class Imbalance & Evaluation Metrics',
        summary: 'Why Macro-F1, Precision-Recall AUC & stratified splits beat raw Accuracy.',
        keyTakeaway: 'Crucial for rare-event detection like exoplanet habitability (<2% positives).',
      },
      {
        topic: 'TF-IDF vs Contextual Embeddings & RAG',
        summary: 'Fast linear baselines vs transformer semantics & sliding-window LLM context.',
        keyTakeaway: 'Balance inference latency, compute budget, and domain nuance.',
      },
      {
        topic: 'Kalman Filtering & Geometric Normalization',
        summary: 'Recursive Predict/Update covariance tuning (Q vs R) & scale-invariant landmarks.',
        keyTakeaway: 'O(1) memory footprint makes Kalman Filters ideal for real-time telemetry.',
      },
    ],
  },
];

export const HIGH_FREQ_QA: HighFreqQA[] = [
  {
    id: 'hq1',
    category: 'frontend',
    categoryLabel: 'React & Frontend',
    question: 'How does React reconciliation work, and why are stable keys important in lists?',
    answer:
      'React maintains a lightweight Virtual DOM tree and uses a Fiber reconciliation diffing heuristic to compare previous and next render trees in O(n) time. Stable, unique keys (like database IDs) let React match moved, inserted, or deleted list items without destroying component state or re-mounting DOM nodes. Using array indices as keys breaks state alignment whenever items are filtered, sorted, or prepended.',
    keyPoints: ['Virtual DOM', 'Fiber Tree', 'O(n) Diffing', 'Stable Keys'],
  },
  {
    id: 'hq2',
    category: 'frontend',
    categoryLabel: 'React & Frontend',
    question: 'What is the difference between debouncing and throttling, and when do you use each?',
    answer:
      'Debouncing delays execution until a pause of N milliseconds after the last event — ideal for search inputs, API autocomplete, and window resize calculations. Throttling guarantees a function runs at most once every N milliseconds during continuous events — ideal for scroll listeners, drag/gesture tracking, and telemetry updates.',
    keyPoints: ['Debouncing', 'Throttling', 'Search Input', '60 FPS Events'],
  },
  {
    id: 'hq3',
    category: 'frontend',
    categoryLabel: 'React & Frontend',
    question: 'How do you prevent stale async responses (race conditions) in React useEffect fetches?',
    answer:
      'Pass an AbortController signal into fetch() and call controller.abort() inside the useEffect cleanup function when dependencies change or the component unmounts. Alternatively, track a boolean ignore flag or use a request-cancellation library like TanStack Query so outdated responses never overwrite newer state.',
    keyPoints: ['AbortController', 'useEffect Cleanup', 'Race Conditions'],
  },
  {
    id: 'hq4',
    category: 'backend',
    categoryLabel: 'Node.js & System Design',
    question: 'Explain the Node.js Event Loop and why CPU-heavy work blocks the server.',
    answer:
      'Node.js executes JavaScript on a single main thread while offloading non-blocking I/O (network sockets, filesystem, timers) to libuv’s OS async primitives and thread pool. Because all incoming requests share that single JS call stack, synchronous CPU-heavy tasks (like image resizing or large JSON parsing) starve other users’ requests. Offload heavy CPU work to Worker Threads, child processes, or background queues.',
    keyPoints: ['Event Loop', 'libuv', 'Non-Blocking I/O', 'Worker Threads'],
  },
  {
    id: 'hq5',
    category: 'backend',
    categoryLabel: 'Node.js & System Design',
    question: 'How do you design an idempotent API for payments, webhooks, or OTP transactions?',
    answer:
      'Require clients/gateways to send a unique Idempotency-Key (or sessionId + step hash). Before executing side effects, atomically check and insert the key into Redis or a unique DB index. If the same key arrives again due to a network retry, return the stored initial response instead of executing a duplicate debit or write.',
    keyPoints: ['Idempotency Key', 'Retries', 'Atomic Lock', 'Webhooks'],
  },
  {
    id: 'hq6',
    category: 'databases',
    categoryLabel: 'MongoDB & SQL',
    question: 'SQL vs NoSQL (MySQL vs MongoDB): how do you decide which one to use?',
    answer:
      'Choose SQL (MySQL/PostgreSQL) when data is highly relational, schemas are strict, and multi-row ACID transactions (like financial ledgers) are central. Choose MongoDB when records are semi-structured or polymorphic (notes, chat threads, varied metadata), read patterns favor fetching self-contained documents without heavy joins, and rapid schema evolution is needed.',
    keyPoints: ['ACID Transactions', 'Document Model', 'Joins vs Embedding', 'Schema Flexibility'],
  },
  {
    id: 'hq7',
    category: 'databases',
    categoryLabel: 'MongoDB & SQL',
    question: 'How do compound indexes work (ESR rule), and why can offset pagination get slow?',
    answer:
      'A compound B-tree index on {a: 1, b: 1, c: 1} accelerates queries filtering by prefixes (a, or a+b) following the Equality -> Sort -> Range (ESR) ordering rule. Deep OFFSET/skip(N) pagination forces the database to scan and discard N rows; switching to cursor-based pagination (where _id > lastSeenId) keeps page fetches constant-time O(log n).',
    keyPoints: ['ESR Rule', 'Compound Index', 'Cursor Pagination', 'B-Tree'],
  },
  {
    id: 'hq8',
    category: 'dsa',
    categoryLabel: 'DSA & Problem Solving',
    question: 'When should you recognize Sliding Window vs Two Pointers vs Prefix Sums?',
    answer:
      'Use Sliding Window for contiguous subarrays/substrings where expanding and shrinking a window maintains a constraint (max length, min window, fixed K). Use Two Pointers on sorted arrays or palindromes/pairs moving inward or at different speeds (cycle detection). Use Prefix Sums + HashMap when negative numbers break monotonicity and you need exact subarray sum counts in O(n).',
    keyPoints: ['Sliding Window', 'Two Pointers', 'Prefix Sum', 'O(n) Complexity'],
  },
  {
    id: 'hq9',
    category: 'dsa',
    categoryLabel: 'DSA & Problem Solving',
    question: 'BFS vs DFS: when is each graph traversal preferred?',
    answer:
      'BFS explores level-by-level using a Queue, making it optimal for shortest paths in unweighted graphs, nearest-neighbor searches, and level-order tree processing. DFS explores deep along a branch using a Stack/recursion with lower memory on wide graphs, ideal for cycle detection, topological sorting, connected components, and backtracking.',
    keyPoints: ['BFS Queue', 'DFS Recursion', 'Shortest Path', 'Topological Sort'],
  },
  {
    id: 'hq10',
    category: 'aiml',
    categoryLabel: 'Python & AI/ML',
    question: 'How do you handle severe class imbalance and prevent data leakage in ML pipelines?',
    answer:
      'Never rely on raw Accuracy under class imbalance; evaluate with Precision-Recall AUC, Macro-F1, and confusion matrices while applying stratified splits and class-weighted losses or SMOTE (strictly inside training folds). To prevent data leakage, always fit scalers, encoders, and imputers exclusively on training data before transforming validation/test sets.',
    keyPoints: ['Data Leakage', 'Macro-F1', 'PR-AUC', 'Stratified CV'],
  },
];
