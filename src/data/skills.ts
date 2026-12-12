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
