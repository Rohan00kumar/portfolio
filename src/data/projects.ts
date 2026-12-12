export type ProjectCategory = 'ml' | 'web' | 'other';

export interface TechDeepDiveItem {
  name: string;
  role: string;
  whyChosen: string;
  tradeoff: string;
}

export interface PipelineStep {
  label: string;
  detail: string;
}

export interface EngineeringChallenge {
  challenge: string;
  solution: string;
}

export interface InterviewQuestion {
  question: string;
  answer: string;
  keyConcepts: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  thumbnail: string;
  subtitle: string;
  overview: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  demoHighlights: string[];
  setupCommands: string[];
  docs: {
    architectureSummary: string;
    pipelineSteps: PipelineStep[];
    techDeepDive: TechDeepDiveItem[];
    challenges: EngineeringChallenge[];
    interviewQA: InterviewQuestion[];
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'p1',
    slug: 'gesture-presentation-controller',
    title: 'Gesture-Based Presentation Controller',
    category: 'ml',
    categoryLabel: 'Machine Learning',
    thumbnail: '/assets/img/gs.png',
    subtitle: 'Control slides with hand gestures',
    overview:
      'A real-time computer vision application that tracks 21 3D hand landmarks via webcam to control presentation slides, pointer laser, and annotations touch-free.',
    tech: ['Python', 'OpenCV', 'MediaPipe'],
    githubUrl: 'https://github.com/Placement-25/Gesture-Based-Presentation-Controller',
    liveUrl: undefined,
    demoHighlights: [
      'Real-time 21-point hand landmark inference at 30+ FPS on CPU',
      'Swipe left/right, zoom, virtual laser pointer & slide annotation gestures',
      'Debounce & cooldown state machine prevents accidental double-slide triggers',
    ],
    setupCommands: [
      'git clone https://github.com/Placement-25/Gesture-Based-Presentation-Controller.git',
      'cd Gesture-Based-Presentation-Controller',
      'pip install opencv-python mediapipe pyautogui',
      'python main.py',
    ],
    docs: {
      architectureSummary:
        'Captures RGB frames through OpenCV, converts color space to RGB for MediaPipe Hands, extracts normalized 21-keypoint coordinates, runs geometric finger-state classification with temporal debouncing, and dispatches OS-level keyboard/mouse events.',
      pipelineSteps: [
        { label: 'Webcam Capture', detail: 'OpenCV VideoCapture (BGR frames)' },
        { label: 'Landmark Detection', detail: 'MediaPipe 21-keypoint palm + finger model' },
        { label: 'Gesture Classifier', detail: 'Euclidean ratios & finger-up bitmask' },
        { label: 'Temporal Debounce', detail: 'Cooldown window & frame smoothing' },
        { label: 'Slide Control', detail: 'PyAutoGUI / OS keystroke dispatch' },
      ],
      techDeepDive: [
        {
          name: 'Python',
          role: 'Core runtime & orchestration',
          whyChosen: 'Rich CV/ML ecosystem with C-backed bindings for fast frame processing.',
          tradeoff: 'GIL limits multi-threaded CPU parallelism, mitigated by vectorized NumPy/C++ extensions.',
        },
        {
          name: 'OpenCV',
          role: 'Video capture, color conversion, and HUD overlay rendering',
          whyChosen: 'Battle-tested real-time frame I/O and drawing primitives with minimal latency.',
          tradeoff: 'Manual resource management (cap.release) required to prevent webcam locks.',
        },
        {
          name: 'MediaPipe Hands',
          role: 'Two-stage palm detector + 21-landmark regression model',
          whyChosen: 'Runs at 30+ FPS on standard laptop CPUs without requiring a dedicated GPU.',
          tradeoff: 'Sensitive to severe motion blur or extreme low-light conditions.',
        },
      ],
      challenges: [
        {
          challenge: 'Accidental rapid slide skips when holding a gesture across consecutive frames.',
          solution: 'Implemented a stateful cooldown timer plus N-frame majority voting before emitting a slide trigger.',
        },
        {
          challenge: 'Scale variance as the presenter moves closer or farther from the webcam.',
          solution: 'Normalized finger-tip distances against wrist-to-MCP palm reference length for scale invariance.',
        },
      ],
      interviewQA: [
        {
          question: 'How does MediaPipe achieve real-time hand tracking without a GPU?',
          answer:
            'MediaPipe uses a two-stage pipeline: a lightweight BlazePalm detector runs only when a hand is lost or enters frame, then a crop-based landmark regressor tracks the 21 3D coordinates using the previous frame’s bounding box, cutting inference compute dramatically.',
          keyConcepts: ['Two-Stage Pipeline', 'BlazePalm', 'ROI Tracking', 'CPU Inference'],
        },
        {
          question: 'How do you prevent jitter and false-positive gesture triggers?',
          answer:
            'Combine spatial hysteresis (requiring landmarks to cross distinct thresholds), temporal smoothing (exponential moving average on pointer coordinates), and a gesture cooldown lock after discrete actions like Next/Previous slide.',
          keyConcepts: ['Debouncing', 'Hysteresis', 'EMA Smoothing', 'State Machine'],
        },
        {
          question: 'Why normalize landmark distances instead of using raw pixel coordinates?',
          answer:
            'Raw pixel distances change with camera resolution and distance from the lens. Dividing distances by the palm base length (wrist to middle-finger MCP) makes gesture rules resolution- and depth-invariant.',
          keyConcepts: ['Scale Invariance', 'Feature Normalization', 'Coordinate Geometry'],
        },
      ],
    },
  },
  {
    id: 'p2',
    slug: 'emogram',
    title: 'Emogram (Social Sentinel)',
    category: 'ml',
    categoryLabel: 'Machine Learning',
    thumbnail: '/assets/img/em.png',
    subtitle: 'Text emotion & sentiment intelligence',
    overview:
      'A Python & web sentiment analysis suite (Emogram / Social Sentinel) that classifies multi-class human emotions in text and visualizes polarity and sentiment shifts.',
    tech: ['Python', 'NLP', 'Scikit-Learn'],
    githubUrl: 'https://github.com/Social-Sentinal/SocialSentinel.git',
    liveUrl: 'https://social-sentinel-tan.vercel.app/',
    demoHighlights: [
      'Modular Python package API for single-sentence & batch corpus analysis',
      'Multi-emotion classification (joy, sadness, anger, fear, surprise, neutral)',
      'Visual charts for sentiment trajectory and emotion distribution',
    ],
    setupCommands: [
      'git clone https://github.com/Placement-25/Emogram.git',
      'cd Emogram',
      'pip install -e .',
      'python -c "import emogram; print(emogram.__doc__)"',
    ],
    docs: {
      architectureSummary:
        'Ingests raw text, applies configurable NLP preprocessing (tokenization, stopword/emoji normalization, lemmatization), vectorizes features, runs emotion scoring, and outputs structured probabilities plus Matplotlib/visual plots.',
      pipelineSteps: [
        { label: 'Text Ingestion', detail: 'Single string, list, or DataFrame input' },
        { label: 'Preprocessing', detail: 'Tokenization, emoji mapping, lemmatization' },
        { label: 'Vectorization', detail: 'TF-IDF / Embedding feature matrix' },
        { label: 'Emotion Scoring', detail: 'Multi-class probability distribution' },
        { label: 'Visualization', detail: 'Radar & timeline emotion charts' },
      ],
      techDeepDive: [
        {
          name: 'Python Package Structure',
          role: 'Installable library with clean public API',
          whyChosen: 'Allows other scripts and notebooks to import Emogram cleanly via pip.',
          tradeoff: 'Requires strict dependency pinning and backward-compatible API design.',
        },
        {
          name: 'NLP Preprocessing & TF-IDF',
          role: 'Text cleaning and statistical n-gram representation',
          whyChosen: 'Fast, interpretable baseline with low memory footprint and deterministic inference.',
          tradeoff: 'Bag-of-words/TF-IDF misses long-range sarcasm unless paired with contextual embeddings.',
        },
      ],
      challenges: [
        {
          challenge: 'Negations ("not happy") flipping sentiment when unigrams are used alone.',
          solution: 'Included bigram/trigram n-gram features and negation-window tagging during preprocessing.',
        },
        {
          challenge: 'Class imbalance across rare emotions like fear or disgust in training datasets.',
          solution: 'Applied stratified splits, class-weighted loss, and macro-F1 evaluation instead of accuracy.',
        },
      ],
      interviewQA: [
        {
          question: 'Why is Macro-F1 preferred over Accuracy in emotion classification?',
          answer:
            'Emotion datasets are almost always imbalanced (e.g., neutral/joy dominate). Accuracy rewards predicting the majority class, whereas Macro-F1 averages F1 equally across every emotion class, exposing poor recall on minority emotions.',
          keyConcepts: ['Macro-F1', 'Class Imbalance', 'Precision-Recall Tradeoff'],
        },
        {
          question: 'When would you choose TF-IDF + Logistic Regression over a Transformer model?',
          answer:
            'TF-IDF + linear models train in seconds, run in <1ms on CPU, and are ideal for resource-constrained environments or clear keyword signals. Transformers shine when deep context, idioms, and sarcasm matter and GPU/latency budgets allow.',
          keyConcepts: ['TF-IDF', 'Transformers', 'Latency vs Accuracy', 'Model Selection'],
        },
      ],
    },
  },
  {
    id: 'p3',
    slug: 'studimi',
    title: 'StudiMI',
    category: 'web',
    categoryLabel: 'Web Development',
    thumbnail: '/assets/img/st.png',
    subtitle: 'Student resource sharing platform',
    overview:
      'A full-stack MERN platform enabling students to upload, discover, bookmark, and organize academic notes, past papers, and collaborative study materials.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    githubUrl: 'https://github.com/Placement-25/StudiMI',
    liveUrl: 'https://studi-mi.vercel.app/',
    demoHighlights: [
      'Role-based JWT authentication with protected student resource endpoints',
      'Tag, semester, and subject-based indexing for fast note discovery',
      'Responsive React dashboard with bookmarking & resource previews',
    ],
    setupCommands: [
      'git clone https://github.com/Placement-25/StudiMI.git',
      'cd StudiMI',
      'npm install',
      'npm run dev',
    ],
    docs: {
      architectureSummary:
        'Three-tier MERN architecture: React SPA client communicates over REST with an Express/Node.js API secured by JWT middleware, backed by MongoDB schemas for users, courses, and study resources.',
      pipelineSteps: [
        { label: 'React Client', detail: 'SPA views, auth state, search/filter UI' },
        { label: 'REST API Gateway', detail: 'Express routes + rate limiting + CORS' },
        { label: 'Auth Middleware', detail: 'JWT verification & RBAC guards' },
        { label: 'Service Layer', detail: 'Validation, pagination & search queries' },
        { label: 'MongoDB Atlas', detail: 'Indexed User & Resource collections' },
      ],
      techDeepDive: [
        {
          name: 'React',
          role: 'Component-driven frontend UI & client state',
          whyChosen: 'Reusable UI primitives and fast virtual DOM updates for filter-heavy resource feeds.',
          tradeoff: 'Client-side routing requires fallback rewrites on static hosts and careful bundle splitting.',
        },
        {
          name: 'Node.js & Express',
          role: 'Non-blocking REST API server',
          whyChosen: 'Shared JavaScript/JSON across client and server accelerates schema validation and iteration.',
          tradeoff: 'CPU-heavy tasks must be offloaded so the single-threaded event loop stays responsive.',
        },
        {
          name: 'MongoDB',
          role: 'Flexible document database for varied study resource metadata',
          whyChosen: 'Schema flexibility handles diverse resource types (PDFs, links, flashcards) cleanly.',
          tradeoff: 'Requires deliberate compound indexing and careful reference vs embedding design.',
        },
      ],
      challenges: [
        {
          challenge: 'Slow search queries as uploaded notes and tags scaled.',
          solution: 'Added MongoDB text & compound indexes on subject, tags, and createdAt with cursor/page limits.',
        },
        {
          challenge: 'Preventing unauthorized edits or deletions of another student’s resources.',
          solution: 'Enforced server-side ownership checks comparing req.user.id against resource.authorId.',
        },
      ],
      interviewQA: [
        {
          question: 'How do you design MongoDB schemas for embedding vs referencing?',
          answer:
            'Embed bounded, frequently co-read subdocuments (e.g., resource tags or summary stats). Reference unbounded or independently queried entities (e.g., User -> Resources) to avoid hitting MongoDB’s 16MB document limit and keep updates atomic.',
          keyConcepts: ['Schema Design', '16MB Limit', 'Compound Indexes', 'Normalization'],
        },
        {
          question: 'How does JWT authentication work and how do you secure it?',
          answer:
            'After login, the server signs a header.payload.signature token with a secret/private key. Clients send it via HttpOnly cookies or Authorization Bearer headers. Short expiry + refresh tokens + HTTPS + server-side secret rotation prevent replay and XSS theft.',
          keyConcepts: ['JWT', 'HttpOnly Cookies', 'RBAC', 'Refresh Tokens'],
        },
      ],
    },
  },
  {
    id: 'p4',
    slug: 'ussd-transaction-system',
    title: 'USSD-Based Transaction System',
    category: 'other',
    categoryLabel: 'Systems & Telecom',
    thumbnail: '/assets/img/us.png',
    subtitle: 'Secure offline USSD transactions',
    overview:
      'An offline-first financial & OTP transaction engine operating over USSD menus and SMS callbacks via Twilio, empowering users without mobile internet.',
    tech: ['Node.js', 'Express.js', 'Twilio API'],
    githubUrl: 'https://github.com/Arsh-2024/ARSH/tree/main/GurdianOTP',
    liveUrl: undefined,
    demoHighlights: [
      'Works on any GSM feature phone with zero internet connectivity',
      'Multi-step stateful USSD menu navigation (CON / END protocol)',
      'Idempotent OTP & transaction verification preventing duplicate debits',
    ],
    setupCommands: [
      'git clone https://github.com/Arsh-2024/ARSH.git',
      'cd ARSH/GurdianOTP',
      'npm install',
      'npm start',
    ],
    docs: {
      architectureSummary:
        'Telecom gateway forwards USSD session webhooks (sessionId, phoneNumber, text) to an Express state-machine controller that parses menu depth, validates GuardianOTP tokens, executes atomic ledger updates, and responds with CON/END prompts.',
      pipelineSteps: [
        { label: 'USSD Dial (*123#)', detail: 'Feature phone -> Telecom Gateway' },
        { label: 'Webhook Ingress', detail: 'Express POST endpoint receives sessionId' },
        { label: 'Session State Machine', detail: 'Tracks menu depth & user input steps' },
        { label: 'OTP & Ledger Guard', detail: 'Idempotency key + PIN/OTP verification' },
        { label: 'Twilio / Gateway Reply', detail: 'CON (continue) or END (terminate) + SMS' },
      ],
      techDeepDive: [
        {
          name: 'Node.js & Express.js',
          role: 'Low-latency webhook handler & USSD state machine',
          whyChosen: 'Telecom gateways impose strict ~5s timeout windows; async I/O handles concurrent sessions cleanly.',
          tradeoff: 'In-memory session stores break across replicas; production requires Redis-backed session state.',
        },
        {
          name: 'Twilio API',
          role: 'Programmable SMS/OTP delivery & carrier integration',
          whyChosen: 'Reliable global delivery receipts and webhook signature verification.',
          tradeoff: 'Per-message carrier cost and regional DLT/regulatory compliance requirements.',
        },
      ],
      challenges: [
        {
          challenge: 'USSD is inherently stateless per HTTP request and sessions time out in ~30–60s.',
          solution: 'Parsed concatenated asterisk-delimited input strings (1*500*1234) alongside sessionId state caching.',
        },
        {
          challenge: 'Network retries causing duplicate financial transfer requests.',
          solution: 'Enforced idempotency keys per sessionId + atomic balance checks before committing transactions.',
        },
      ],
      interviewQA: [
        {
          question: 'How do you guarantee idempotency in payment or transaction APIs?',
          answer:
            'Each transaction attempt carries a unique idempotency key (or USSD sessionId + step hash). The server stores the key atomically in a unique DB constraint or Redis before execution so gateway retries return the cached result instead of double-charging.',
          keyConcepts: ['Idempotency', 'Atomic Transactions', 'Race Conditions', 'State Machine'],
        },
        {
          question: 'Why are CON and END prefixes critical in USSD protocols?',
          answer:
            'USSD gateways use CON to keep the interactive session open awaiting the user’s next digit, and END to close the session and display the final receipt. Improper termination leaks session slots or leaves users stuck.',
          keyConcepts: ['USSD Protocol', 'Session Lifecycle', 'Telecom Webhooks'],
        },
      ],
    },
  },
  {
    id: 'p5',
    slug: 'loadstream',
    title: 'LoadStream',
    category: 'web',
    categoryLabel: 'Web & Networking',
    thumbnail: '/assets/img/ls.png',
    subtitle: 'Adaptive load balancer & streaming',
    overview:
      'An adaptive load-balancing and streaming traffic controller that dynamically monitors node health and network conditions to keep throughput smooth.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Algorithms'],
    githubUrl: 'https://github.com/Rohan00kumar/LoadStream',
    liveUrl: undefined,
    demoHighlights: [
      'Visualizes real-time request distribution across backend worker nodes',
      'Adaptive routing strategies: Round Robin, Weighted, and Least-Latency',
      'Simulated node failure & automatic health-check failover recovery',
    ],
    setupCommands: [
      'git clone https://github.com/Rohan00kumar/LoadStream.git',
      'cd LoadStream',
      '# Open index.html or run local static server:',
      'npx serve .',
    ],
    docs: {
      architectureSummary:
        'Simulates and orchestrates incoming client traffic through a configurable Layer-7 balancer that probes node health/latency, selects optimal upstream nodes or stream bitrates, and visualizes queue saturation in real time.',
      pipelineSteps: [
        { label: 'Client Requests', detail: 'Concurrent traffic & bandwidth probes' },
        { label: 'Health Monitor', detail: 'Heartbeat checks & latency tracking' },
        { label: 'Balancer Engine', detail: 'Round Robin / Least Connections / Adaptive' },
        { label: 'Upstream Nodes', detail: 'Dynamic worker pool & failover' },
        { label: 'Telemetry UI', detail: 'Live throughput & buffer metrics' },
      ],
      techDeepDive: [
        {
          name: 'Vanilla JavaScript (ES6+)',
          role: 'Balancer scheduler & real-time telemetry simulation loop',
          whyChosen: 'Zero-overhead deterministic control over request queues, timers, and DOM/Canvas updates.',
          tradeoff: 'Manual state synchronization compared to reactive frameworks for large dashboards.',
        },
        {
          name: 'HTML5 & CSS3',
          role: 'Interactive traffic visualizer and control panel',
          whyChosen: 'Hardware-accelerated CSS transitions keep live node animations smooth at 60 FPS.',
          tradeoff: 'Complex graph visualizations eventually benefit from Canvas/WebGL at very high node counts.',
        },
      ],
      challenges: [
        {
          challenge: 'Preventing cascading overload when one node slows down or goes offline.',
          solution: 'Implemented circuit-breaker thresholds and active health checks to drain unhealthy nodes automatically.',
        },
      ],
      interviewQA: [
        {
          question: 'Compare Round Robin, Least Connections, and Consistent Hashing.',
          answer:
            'Round Robin distributes evenly assuming equal request cost. Least Connections adapts to variable request durations by picking the least busy server. Consistent Hashing maps keys (like userId) onto a hash ring so cache affinity is preserved with minimal remapping when nodes scale.',
          keyConcepts: ['Load Balancing', 'Least Connections', 'Consistent Hashing', 'Circuit Breaker'],
        },
        {
          question: 'What is the difference between L4 and L7 load balancing?',
          answer:
            'Layer 4 operates at TCP/UDP (IP + port) for ultra-fast packet forwarding without inspecting payloads. Layer 7 operates at HTTP/HTTPS, enabling path-based routing, header inspection, TLS termination, and smart caching at slightly higher CPU cost.',
          keyConcepts: ['L4 vs L7', 'TLS Termination', 'Health Checks'],
        },
      ],
    },
  },
  {
    id: 'p6',
    slug: 'layra',
    title: 'Layra',
    category: 'web',
    categoryLabel: 'Web & AI Bot',
    thumbnail: '/assets/img/ly.png',
    subtitle: 'Interactive AI learning assistant',
    overview:
      'An interactive full-stack AI bot and learning workspace combining conversational guidance, structured study modules, and persistent user progress in MongoDB.',
    tech: ['React', 'Node.js', 'MongoDB', 'AI APIs'],
    githubUrl: 'https://github.com/Placement-25/Layra',
    liveUrl: 'https://layra-theta.vercel.app/',
    demoHighlights: [
      'Conversational AI tutor tailored for interactive topic mastery',
      'Persistent chat history, module progress, and adaptive quizzes in MongoDB',
      'Clean full-stack React + Express architecture with async prompt handling',
    ],
    setupCommands: [
      'git clone https://github.com/Placement-25/Layra.git',
      'cd Layra',
      'npm install',
      'npm run dev',
    ],
    docs: {
      architectureSummary:
        'React conversational UI dispatches prompts to a Node.js backend that enriches context with user module history from MongoDB, invokes the AI inference API, and persists session turns and quiz feedback.',
      pipelineSteps: [
        { label: 'React Chat UI', detail: 'Streaming message feed & module selector' },
        { label: 'Node.js Orchestrator', detail: 'Prompt construction & rate limiting' },
        { label: 'Context Enrichment', detail: 'Fetches recent turns & topic context' },
        { label: 'LLM Inference', detail: 'Structured educational response generation' },
        { label: 'MongoDB Persistence', detail: 'Saves conversations & learning progress' },
      ],
      techDeepDive: [
        {
          name: 'React',
          role: 'Interactive chat & learning module interface',
          whyChosen: 'Responsive state updates for optimistic message rendering and markdown/code formatting.',
          tradeoff: 'Requires careful virtualization or pagination for very long chat transcripts.',
        },
        {
          name: 'Node.js & MongoDB',
          role: 'API proxy, auth, and conversation history store',
          whyChosen: 'Keeps LLM API keys strictly server-side while storing nested conversation threads naturally as documents.',
          tradeoff: 'Long conversation arrays should be capped or archived to keep document reads fast.',
        },
      ],
      challenges: [
        {
          challenge: 'Protecting LLM API keys and preventing prompt/cost abuse.',
          solution: 'Proxied all AI requests through authenticated Node.js endpoints with input length caps and rate limits.',
        },
        {
          challenge: 'Maintaining coherent multi-turn tutoring without blowing up token limits.',
          solution: 'Applied a sliding-window context strategy retaining system instructions + the most recent K turns.',
        },
      ],
      interviewQA: [
        {
          question: 'Why must LLM API calls always go through a backend proxy instead of the browser?',
          answer:
            'Calling LLM APIs directly from client-side JS exposes secret API keys in network tabs and bundle code, allowing anyone to abuse your quota. A backend server protects credentials, enforces rate limits, validates input, and logs usage.',
          keyConcepts: ['API Security', 'Backend Proxy', 'Rate Limiting', 'Token Management'],
        },
        {
          question: 'How do you manage context window limits in multi-turn chatbots?',
          answer:
            'Use a sliding window of the latest N turns, periodically summarize older turns into a compact memory block, or retrieve only semantically relevant past snippets via vector search (RAG).',
          keyConcepts: ['Context Window', 'Sliding Window', 'Summarization', 'RAG'],
        },
      ],
    },
  },
  {
    id: 'p7',
    slug: 'kalmanflow',
    title: 'KalmanFlow',
    category: 'ml',
    categoryLabel: 'Machine Learning',
    thumbnail: '/assets/img/kf.png',
    subtitle: 'Real-time state estimation & prediction',
    overview:
      'A clean NumPy-powered implementation of the Kalman Filter for real-time noisy signal smoothing, trajectory tracking, and predictive state estimation.',
    tech: ['Python', 'NumPy', 'Linear Algebra'],
    githubUrl: 'https://github.com/Arsh-2024/KalmFlow',
    liveUrl: undefined,
    demoHighlights: [
      'Pure vectorized NumPy matrix implementation of Predict & Update cycles',
      'Tunable Process Noise (Q) and Measurement Noise (R) covariance matrices',
      'Handles missing/noisy sensor readings with optimal minimum-variance estimation',
    ],
    setupCommands: [
      'git clone https://github.com/Arsh-2024/KalmFlow.git',
      'cd KalmFlow',
      'pip install numpy matplotlib',
      'python main.py',
    ],
    docs: {
      architectureSummary:
        'Executes the recursive two-step Bayesian filter in NumPy: Predict projects the prior state x and covariance P forward via state-transition matrix F, then Update computes Kalman Gain K and fuses noisy measurement z.',
      pipelineSteps: [
        { label: 'Noisy Sensor Input', detail: 'Position/velocity or time-series signal z_k' },
        { label: 'State Prediction', detail: 'x̂ = F·x + B·u,  P = F·P·Fᵀ + Q' },
        { label: 'Kalman Gain', detail: 'K = P·Hᵀ·(H·P·Hᵀ + R)⁻¹' },
        { label: 'Measurement Update', detail: 'x = x̂ + K·(z - H·x̂)' },
        { label: 'Covariance Update', detail: 'P = (I - K·H)·P -> Next timestep' },
      ],
      techDeepDive: [
        {
          name: 'NumPy',
          role: 'Vectorized matrix multiplication & inversion',
          whyChosen: 'BLAS/LAPACK-backed array math executes Predict/Update steps in microseconds per timestep.',
          tradeoff: 'Explicit matrix inverse np.linalg.inv can be numerically unstable; np.linalg.solve or Cholesky is safer at scale.',
        },
        {
          name: 'Kalman Filter Mathematics',
          role: 'Optimal recursive linear-Gaussian state estimator',
          whyChosen: 'Requires O(1) memory (only current state + covariance) unlike batch sliding-window regressions.',
          tradeoff: 'Assumes linear dynamics and Gaussian noise; non-linear systems require EKF or UKF.',
        },
      ],
      challenges: [
        {
          challenge: 'Filter divergence or sluggish tracking when Q and R matrices are poorly tuned.',
          solution: 'Structured tunable Q/R parameterization and tested innovation residuals to balance responsiveness vs smoothness.',
        },
      ],
      interviewQA: [
        {
          question: 'Intuitively, what does the Kalman Gain (K) control?',
          answer:
            'Kalman Gain acts as a dynamic blending factor between 0 and 1. When measurement noise R is high compared to model uncertainty P, K approaches 0 so the filter trusts its motion prediction. When R is low, K approaches 1 so it trusts the new sensor measurement.',
          keyConcepts: ['Kalman Gain', 'Process Noise Q', 'Measurement Noise R', 'Bayesian Filtering'],
        },
        {
          question: 'When does a standard Kalman Filter fail, and what replaces it?',
          answer:
            'Standard Kalman Filters assume linear state transitions and Gaussian noise. For non-linear dynamics (like polar-to-Cartesian radar or robotics rotation), we use an Extended Kalman Filter (EKF via Jacobians) or Unscented Kalman Filter (UKF via sigma points).',
          keyConcepts: ['Linearity Assumption', 'EKF', 'UKF', 'Jacobians'],
        },
      ],
    },
  },
  {
    id: 'p8',
    slug: 'habitable-exoplanet-exploration',
    title: 'Habitable Exoplanet Exploration (Cosmos)',
    category: 'other',
    categoryLabel: 'Astrophysics & Web',
    thumbnail: '/assets/img/hx.png',
    subtitle: 'ML-backed habitable exoplanet explorer',
    overview:
      'An interactive scientific web application (Cosmos) integrating NASA Exoplanet Archive data with ML habitability scoring to explore potentially Earth-like worlds.',
    tech: ['React', 'NASA APIs', 'Machine Learning'],
    githubUrl: 'https://github.com/Exo-Planetry/Cosmos_web',
    liveUrl: 'https://cosmos-web-4ddd.vercel.app/',
    demoHighlights: [
      'Integrates real astronomical datasets from NASA Exoplanet Archive APIs',
      'Visualizes Habitable Zone (Goldilocks) boundaries, stellar flux & planetary radius',
      'Backed by published ML research on exoplanet habitability classification',
    ],
    setupCommands: [
      'git clone https://github.com/Exo-Planetry/Cosmos_web.git',
      'cd Cosmos_web',
      'npm install',
      'npm run dev',
    ],
    docs: {
      architectureSummary:
        'React frontend queries NASA Exoplanet TAP/REST APIs, normalizes stellar & orbital parameters (insolation flux, equilibrium temperature, radius, mass), applies ML habitability classification, and renders interactive planet comparisons.',
      pipelineSteps: [
        { label: 'NASA TAP API', detail: 'Astronomical catalog query (Kepler / TESS)' },
        { label: 'Feature Cleaning', detail: 'Imputation of missing mass/radius/flux' },
        { label: 'ML Scoring', detail: 'Conservative vs Optimistic Habitable Zone' },
        { label: 'Interactive UI', detail: 'Filterable planet cards & orbital metrics' },
      ],
      techDeepDive: [
        {
          name: 'React + Visualization',
          role: 'Interactive astrophysics explorer UI',
          whyChosen: 'Makes dense astronomical tables accessible with instant filtering and visual comparisons.',
          tradeoff: 'Large catalog responses require client caching and pagination to avoid main-thread stalls.',
        },
        {
          name: 'NASA Exoplanet APIs + ML',
          role: 'Live confirmed exoplanet telemetry & habitability classification',
          whyChosen: 'Grounds the application in verified peer-reviewed astronomical catalogs.',
          tradeoff: 'Real catalogs have missing fields (e.g., unobserved planetary mass) requiring careful feature imputation.',
        },
      ],
      challenges: [
        {
          challenge: 'Severe class imbalance: less than 2% of confirmed exoplanets are potentially habitable.',
          solution: 'Used SMOTE/class weighting, domain-driven Goldilocks zone features, and Precision-Recall/ROC-AUC metrics.',
        },
      ],
      interviewQA: [
        {
          question: 'How did you handle missing astronomical values and severe class imbalance?',
          answer:
            'Astronomical observations frequently miss parameters like mass or eccentricity. We used domain-consistent median/KNN imputation and handled <2% positive habitability labels via stratified cross-validation, class weights, and Precision-Recall AUC rather than raw accuracy.',
          keyConcepts: ['Class Imbalance', 'Missing Data Imputation', 'PR-AUC', 'Feature Engineering'],
        },
        {
          question: 'Which physical features matter most for exoplanet habitability?',
          answer:
            'Stellar insolation flux (energy received relative to Earth), equilibrium surface temperature, planetary radius/mass (rocky vs gas giant boundary around ~1.6 Earth radii), and host star spectral type/stability.',
          keyConcepts: ['Insolation Flux', 'Habitable Zone', 'Domain Feature Engineering'],
        },
      ],
    },
  },
  {
    id: 'p9',
    slug: 'livio',
    title: 'Livio — Best PG Near Me',
    category: 'web',
    categoryLabel: 'Web Development',
    thumbnail: '/assets/img/livio.svg',
    subtitle: 'Verified PG & co-living discovery platform',
    overview:
      'A full-stack accommodation discovery platform helping students and professionals search verified PG stays, compare amenities, filter by budget and locality, and connect directly without brokerage.',
    tech: ['React', 'Node.js', 'MongoDB', 'REST API'],
    githubUrl: 'https://github.com/Rohan00kumar',
    liveUrl: 'https://www.bestpgnearme.com/',
    demoHighlights: [
      'Production live deployment serving verified PG & co-living listings at bestpgnearme.com',
      'Location-first filtering by price, room sharing type, food & Wi-Fi amenities',
      'Direct owner inquiry workflow with SEO-friendly listing pages',
    ],
    setupCommands: [
      '# Live production site available at:',
      'https://www.bestpgnearme.com/',
    ],
    docs: {
      architectureSummary:
        'Client-server web architecture featuring fast filterable listing feeds, structured property metadata schemas, media optimization, and direct lead/booking inquiries backed by REST APIs and indexed database queries.',
      pipelineSteps: [
        { label: 'Discovery UI', detail: 'Locality search, budget sliders & amenity filters' },
        { label: 'API Query Layer', detail: 'Paginated & indexed property filtering' },
        { label: 'Listing Store', detail: 'Verified PG metadata, pricing & room tiers' },
        { label: 'Lead Capture', detail: 'Direct visit booking & owner notifications' },
      ],
      techDeepDive: [
        {
          name: 'React + Modern Web UI',
          role: 'Responsive listing cards, search filters & detail views',
          whyChosen: 'Instant client-side filter transitions and mobile-first browsing for students on the move.',
          tradeoff: 'Requires SSR/meta-tag optimization or pre-rendering for strong local search SEO.',
        },
        {
          name: 'Indexed Property Database',
          role: 'Geo/locality & multi-facet amenity querying',
          whyChosen: 'Supports fast compound queries across city, rent range, and occupancy type.',
          tradeoff: 'Needs thoughtful cache invalidation when property availability changes.',
        },
      ],
      challenges: [
        {
          challenge: 'Multi-filter search latency when combining city, price band, gender preference, and amenities.',
          solution: 'Structured compound database indexes and debounced URL-synced filter queries with pagination.',
        },
        {
          challenge: 'Ensuring listing trust and clean mobile image load times across property galleries.',
          solution: 'Implemented lazy-loaded responsive images and structured verification badges per property.',
        },
      ],
      interviewQA: [
        {
          question: 'How do you design fast multi-facet filtering (price, location, amenities) in a listings app?',
          answer:
            'Sync filter state with URL query parameters for shareable links, debounce rapid slider changes on the client, and back the API with compound indexes + cursor/limit pagination so queries stay sub-50ms as listings grow.',
          keyConcepts: ['Compound Indexing', 'Debouncing', 'URL State Sync', 'Pagination'],
        },
        {
          question: 'How would you improve SEO and Core Web Vitals for a real-estate/PG marketplace?',
          answer:
            'Pre-render or SSR city/property pages with semantic schema.org LodgingBusiness metadata, serve compressed WebP/AVIF images with explicit aspect ratios to eliminate CLS, and cache popular city queries at the CDN edge.',
          keyConcepts: ['Core Web Vitals', 'CLS Prevention', 'Edge Caching', 'Structured Data'],
        },
      ],
    },
  },
  {
    id: 'p10',
    slug: 'orbit',
    title: 'ORBIT',
    category: 'web',
    categoryLabel: 'Web Development',
    thumbnail: '/assets/img/orbit.svg',
    subtitle: 'Modular cloud & AI frontend workspace',
    overview:
      'A sleek, responsive cloud-connected frontend workspace built for modular workflows, real-time API orchestration, and streamlined interactive user experiences.',
    tech: ['React', 'TypeScript', 'Vercel', 'REST API'],
    githubUrl: 'https://github.com/Rohan00kumar',
    liveUrl: 'https://frontend-lyara.vercel.app/',
    demoHighlights: [
      'Deployed live on Vercel Edge Network with instant global routing',
      'Modular component architecture with resilient async API state handling',
      'Responsive glassmorphic workspace tailored for desktop & mobile viewports',
    ],
    setupCommands: [
      '# Live production deployment available at:',
      'https://frontend-lyara.vercel.app/',
    ],
    docs: {
      architectureSummary:
        'Single-page React application deployed on Vercel CDN communicating asynchronously with backend microservices via typed REST endpoints, structured state hooks, and optimistic UI updates.',
      pipelineSteps: [
        { label: 'Edge Delivery', detail: 'Vercel CDN serves static React bundle' },
        { label: 'Client Router', detail: 'Code-split views & guarded navigation' },
        { label: 'Typed API Client', detail: 'Fetch wrappers with retry & error boundaries' },
        { label: 'Backend Services', detail: 'Cloud APIs & persistent state sync' },
      ],
      techDeepDive: [
        {
          name: 'React + Component System',
          role: 'Composable UI views and state orchestration',
          whyChosen: 'Strong component isolation keeps complex multi-panel dashboards maintainable.',
          tradeoff: 'Requires disciplined memoization and route-level code splitting to keep initial JS lean.',
        },
        {
          name: 'Vercel Edge Deployment',
          role: 'Automated CI/CD & global CDN distribution',
          whyChosen: 'Zero-config preview deployments per branch and sub-50ms TTFB worldwide.',
          tradeoff: 'SPA routes require explicit rewrite rules in vercel.json to prevent 404s on refresh.',
        },
      ],
      challenges: [
        {
          challenge: 'Handling network latency and partial API failures gracefully in a multi-module frontend.',
          solution: 'Added structured loading skeletons, abortable fetch requests, and isolated error boundaries.',
        },
      ],
      interviewQA: [
        {
          question: 'Why do SPAs return 404 on deep route refreshes on static hosts, and how do you fix it?',
          answer:
            'Static CDNs look for a physical file matching the URL path (e.g. /dashboard/index.html). Configuring a rewrite rule in vercel.json to route non-asset requests to /index.html lets React Router resolve the route client-side.',
          keyConcepts: ['SPA Routing', 'Edge Rewrites', 'vercel.json', 'CDN Caching'],
        },
        {
          question: 'How do you prevent race conditions when users switch tabs or trigger rapid API fetches?',
          answer:
            'Use AbortController inside useEffect cleanup (or request IDs / TanStack Query cancellation) so stale responses from earlier requests are aborted or ignored before updating state.',
          keyConcepts: ['AbortController', 'Race Conditions', 'Async State', 'Cleanup Effects'],
        },
      ],
    },
  },
];
