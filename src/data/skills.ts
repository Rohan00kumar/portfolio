export type SkillCategoryKey = 'all' | 'languages' | 'frameworks' | 'databases' | 'ml' | 'tools';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategoryKey, 'all'>;
  level: number; // 0-100
  tagline: string;
  relatedProjectSlugs: string[];
}

export interface SkillGroup {
  key: Exclude<SkillCategoryKey, 'all'>;
  title: string;
  description: string;
  skills: SkillItem[];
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
        level: 92,
        tagline: 'CV, NLP, scientific computing & packaging',
        relatedProjectSlugs: ['gesture-presentation-controller', 'emogram', 'kalmanflow'],
      },
      {
        name: 'JavaScript / TypeScript',
        category: 'languages',
        level: 90,
        tagline: 'Modern ES6+, async APIs & type-safe React',
        relatedProjectSlugs: ['studimi', 'loadstream', 'layra', 'ussd-transaction-system'],
      },
      {
        name: 'HTML5 & CSS3',
        category: 'languages',
        level: 92,
        tagline: 'Semantic markup, Grid/Flexbox & animations',
        relatedProjectSlugs: ['loadstream', 'studimi', 'habitable-exoplanet-exploration'],
      },
    ],
  },
  {
    key: 'frameworks',
    title: 'Frameworks & Runtime',
    description: 'Production libraries and backend runtimes for responsive, scalable apps.',
    skills: [
      {
        name: 'React',
        category: 'frameworks',
        level: 90,
        tagline: 'Component architecture, hooks & SPA routing',
        relatedProjectSlugs: ['studimi', 'layra', 'habitable-exoplanet-exploration'],
      },
      {
        name: 'Node.js & Express',
        category: 'frameworks',
        level: 86,
        tagline: 'REST APIs, middleware, JWT & webhooks',
        relatedProjectSlugs: ['studimi', 'layra', 'ussd-transaction-system'],
      },
      {
        name: 'Framer Motion & Vite',
        category: 'frameworks',
        level: 84,
        tagline: 'Fluid UI transitions & fast asset bundling',
        relatedProjectSlugs: ['studimi', 'layra'],
      },
    ],
  },
  {
    key: 'databases',
    title: 'Databases & Storage',
    description: 'Document and relational persistence with indexing and query optimization.',
    skills: [
      {
        name: 'MongoDB',
        category: 'databases',
        level: 85,
        tagline: 'Schema modeling, aggregation & indexes',
        relatedProjectSlugs: ['studimi', 'layra'],
      },
      {
        name: 'MySQL',
        category: 'databases',
        level: 80,
        tagline: 'Normalized schemas, joins & transactions',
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
        level: 86,
        tagline: 'Classification, feature engineering & evaluation',
        relatedProjectSlugs: ['habitable-exoplanet-exploration', 'emogram', 'kalmanflow'],
      },
      {
        name: 'OpenCV & MediaPipe',
        category: 'ml',
        level: 85,
        tagline: 'Real-time landmark tracking & frame pipelines',
        relatedProjectSlugs: ['gesture-presentation-controller'],
      },
      {
        name: 'NumPy & NLP',
        category: 'ml',
        level: 84,
        tagline: 'Vectorized state estimation & sentiment models',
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
        level: 90,
        tagline: 'Branching, PR reviews & collaborative repos',
        relatedProjectSlugs: ['studimi', 'layra', 'loadstream'],
      },
      {
        name: 'Vercel & Serverless',
        category: 'tools',
        level: 85,
        tagline: 'Edge routing, CI/CD & serverless endpoints',
        relatedProjectSlugs: ['studimi', 'layra'],
      },
      {
        name: 'Twilio & NASA APIs',
        category: 'tools',
        level: 82,
        tagline: 'Telecom USSD/SMS & scientific data APIs',
        relatedProjectSlugs: ['ussd-transaction-system', 'habitable-exoplanet-exploration'],
      },
    ],
  },
];
