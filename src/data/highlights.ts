export interface HighlightItem {
  id: string;
  badge: string;
  date: string;
  title: string;
  organization: string;
  description: string;
  impactPoints: string[];
  tags: string[];
  relatedProjectSlug?: string;
  kind: 'award' | 'research' | 'engineering';
}

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'h1',
    badge: '1st Place Winner',
    date: 'Hackathon Achievement',
    title: 'Bitsine Hackathon Winner',
    organization: 'Bitsine College-Level Hackathon',
    description:
      'Secured 1st prize at the Bitsine college-level hackathon for architecting and shipping an innovative, accessible technology solution under tight time constraints.',
    impactPoints: [
      'Designed end-to-end architecture, live prototype, and real-time demo under 24-hour sprint pressure.',
      'Demonstrated resilience, offline/edge accessibility, and clean user experience to the judging panel.',
    ],
    tags: ['1st Prize', 'Rapid Prototyping', 'System Design', 'Team Leadership'],
    relatedProjectSlug: 'ussd-transaction-system',
    kind: 'award',
  },
  {
    id: 'h2',
    badge: 'Published Research',
    date: 'Academic Publication',
    title: 'ML for Habitable Exoplanet Exploration',
    organization: 'Machine Learning & Astrophysics Research',
    description:
      'Published research paper applying machine learning classification and domain-driven feature engineering to identify potentially habitable exoplanets from NASA astronomical catalogs.',
    impactPoints: [
      'Addressed extreme class imbalance (<2% habitable candidates) using stratified validation and PR-AUC metrics.',
      'Translated the research findings into an interactive web explorer (Cosmos_web) powered by NASA APIs.',
    ],
    tags: ['Research Paper', 'Machine Learning', 'NASA Data', 'Classification'],
    relatedProjectSlug: 'habitable-exoplanet-exploration',
    kind: 'research',
  },
  {
    id: 'h3',
    badge: 'Full-Stack & AI Systems',
    date: 'Portfolio Engineering',
    title: '8+ Cross-Domain Production & Research Projects',
    organization: 'Web, Computer Vision, NLP & Telecom',
    description:
      'Built an end-to-end engineering portfolio spanning MERN applications, AI bots, real-time MediaPipe computer vision controllers, Kalman filtering, and offline USSD transaction engines.',
    impactPoints: [
      'Documented every project with system architecture pipelines, tech-stack trade-offs, and interview concepts.',
      'Focused on low-latency performance, clean responsive UI, and real-world accessibility.',
    ],
    tags: ['Full-Stack', 'Computer Vision', 'NLP', 'Architecture'],
    relatedProjectSlug: 'gesture-presentation-controller',
    kind: 'engineering',
  },
];
