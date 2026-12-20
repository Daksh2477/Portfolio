/* Verified project catalog for Daksh Parmar's portfolio.
 * Every link, metric, and architectural note comes directly from
 * Daksh's GitHub repositories (github.com/Daksh2477) and resume.
 */
window.PROJECTS = [
  {
    id: 'student-performance-analytics',
    featured: true,
    title: 'Student Performance Analytics',
    category: 'datascience',
    categoryLabel: 'Data Science & ML',
    year: '2026',
    badge: 'Flagship ML Project',
    badgeLive: true,
    summary:
      'End-to-end data science workflow investigating how study habits, attendance, academic history, and lifestyle factors relate to student outcomes — combining 6 executed notebooks, statistical hypothesis testing, leakage-free Scikit-learn pipelines, and an 11-section Streamlit dashboard.',
    highlights: [
      'Strictly separates real-world UCI 320 data (395 Math, 649 Portuguese, 382 paired) from the synthetic CC0 benchmark (6,607 rows).',
      'Early-warning (no G1/G2) vs. progress-aware ML pipelines evaluated with 5-fold CV and held-out test splits.',
      'Verified by 15 automated unittest checks covering loading, cleaning, paired joins, statistics, and inference.'
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'SciPy', 'Scikit-learn', 'Streamlit', 'Jupyter', 'unittest'],
    image: 'assets/projects/student-performance-overview.png',
    imageAlt: 'Student Performance Analytics Streamlit overview dashboard showing real-world UCI and synthetic benchmark KPI cards',
    gallery: [
      {
        src: 'assets/projects/student-performance-overview.png',
        label: 'Overview Dashboard',
        caption: 'Overview view separating real-world UCI Mathematics (n=395) from the synthetic CC0 benchmark (n=6,607) with explicit provenance badges.'
      },
      {
        src: 'assets/projects/student-performance-ml.png',
        label: 'ML Evaluation',
        caption: 'Model comparison view for early-warning UCI Math regression showing 5-fold CV R² and held-out test metrics.'
      }
    ],
    metrics: [
      { value: 'R² = 0.806', label: 'UCI Math (with G1/G2)' },
      { value: 'R² = 0.282', label: 'Early-Warning (no G1/G2)' },
      { value: 'p = 5.56e-21', label: 'Paired Math vs. Portuguese' },
      { value: '15 / 15', label: 'Automated Unit Tests' }
    ],
    problem:
      'Many student-performance notebooks merge incompatible datasets, leak prior-term grades into early-warning models, or present synthetic benchmarks as real student data. This project enforces strict provenance, honest baselines, and reproducibility.',
    approach: [
      'Built 6 executed Jupyter notebooks covering data auditing, cleaning, EDA, hypothesis testing (paired t-test, Wilcoxon, ANOVA, Kruskal-Wallis, Chi-square), feature engineering, and model training.',
      'Structured a modular src/ package separating configuration, preprocessing, statistics, plotting, training, and validated inference.',
      'Prevented leakage using Scikit-learn Pipeline and ColumnTransformer inside 5-fold cross-validation.',
      'Exposed insights through an interactive 11-section Streamlit dashboard with risk-tier filters and CSV export.'
    ],
    github: 'https://github.com/Daksh2477/Student-Performance-Analytics',
    demo: null,
    note: 'Open Source · MIT'
  },
  {
    id: 'runtimezero',
    featured: false,
    title: 'RunTimeZero (AlgaCarbon)',
    category: 'hackathon',
    categoryLabel: 'Hackathon · ML',
    year: 'HackOut\'26',
    badge: 'Live Demo',
    badgeLive: true,
    summary:
      'Algae-based carbon sequestration verification platform built for HackOut\'26 (DA-IICT Gandhinagar). Cross-checks operator claims against independent satellite, weighbridge, and physics-ceiling bounds so over-crediting fails by design.',
    highlights: [
      'Qualified for the online round at HackOut\'26 (DA-IICT Gandhinagar) as Team RunTimeZero.',
      'Developed Python & Pandas preprocessing and early crash-detection workflows from algae-pond data and simulated sensors.'
    ],
    stack: ['Python', 'Pandas', 'ML', 'Data Analysis', 'Node.js', 'TypeScript', 'PostgreSQL', 'Rust WASM'],
    image: 'assets/projects/runtimezero-arch.svg',
    imageAlt: 'Architecture diagram for RunTimeZero AlgaCarbon verification formula',
    gallery: [
      {
        src: 'assets/projects/runtimezero-arch.svg',
        label: 'Verification Architecture',
        caption: 'Core anti-fraud design: creditable = min(claimed, independent_lower_bound, physics_ceiling).'
      }
    ],
    metrics: [
      { value: 'HackOut\'26', label: 'DA-IICT Gandhinagar' },
      { value: 'Qualified', label: 'Online Round' },
      { value: 'Live App', label: 'Deployed Demo' }
    ],
    problem:
      'In voluntary carbon markets, operators often self-report sequestration numbers without independent verification, making over-crediting easy to miss even when registry logs stay intact.',
    approach: [
      'Designed the core verification rule: creditable = min(claimed, independent_lower_bound, physics_ceiling).',
      'Built data preprocessing and monitoring workflows in Python and Pandas using historical algae-pond datasets and simulated sensor telemetry for crash detection.',
      'Integrated with the full team platform featuring live deployment at algacarbon.itzzsuperrr.me.'
    ],
    github: 'https://github.com/Daksh2477/RunTimeZero',
    demo: 'https://algacarbon.itzzsuperrr.me',
    note: 'Team Project'
  },
  {
    id: 'cinematch',
    featured: false,
    title: 'CineMatch',
    category: 'fullstack',
    categoryLabel: 'Full-Stack · ML',
    year: '2026',
    badge: 'CI Passing',
    badgeLive: false,
    summary:
      'Full-stack movie discovery and recommendation platform powered by React, Django REST Framework, SQLite, and scikit-learn. Supports content-based (TF-IDF + cosine similarity), genre, weighted-popularity, and hybrid recommendations.',
    highlights: [
      'Multi-mode recommendation engine with MovieLens-compatible CSV ingestion pipeline.',
      'Includes personal watchlist, ratings, recommendation history, pytest/Vitest suites, and GitHub Actions CI.'
    ],
    stack: ['React', 'Vite', 'Django REST', 'Python', 'scikit-learn', 'SQLite', 'GitHub Actions'],
    image: 'assets/projects/cinematch-preview.svg',
    imageAlt: 'CineMatch architecture showing React frontend, Django REST API, and scikit-learn TF-IDF ranking',
    gallery: [
      {
        src: 'assets/projects/cinematch-preview.svg',
        label: 'System Architecture',
        caption: 'React + Vite client backed by Django REST Framework and scikit-learn TF-IDF cosine similarity ranking.'
      }
    ],
    metrics: [
      { value: '4 Modes', label: 'Content · Genre · Pop · Hybrid' },
      { value: 'CI Enabled', label: 'pytest & Vitest Checks' },
      { value: 'DRF API', label: 'Modular REST Backend' }
    ],
    problem:
      'Finding relevant films quickly requires balancing textual metadata similarity with rating reliability so obscure titles with tiny vote counts do not dominate top results.',
    approach: [
      'Vectorized combined titles, descriptions, genres, directors, cast, and keywords with TfidfVectorizer and ranked similarity via cosine_similarity.',
      'Applied Bayesian weighted popularity ranking (v/(v+m))·R + (m/(v+m))·C using the 70th percentile vote threshold.',
      'Paired Django REST endpoints with a responsive React + Vite frontend and automated GitHub Actions tests.'
    ],
    github: 'https://github.com/Daksh2477/CineMatch',
    demo: null,
    note: 'Open Source · MIT'
  },
  {
    id: 'event-payment-registration',
    featured: false,
    title: 'Event Payment Registration System',
    category: 'fullstack',
    categoryLabel: 'Backend · Payments',
    year: '2026',
    badge: 'Backend Build',
    badgeLive: false,
    summary:
      'Web-based event registration application engineered with Node.js and Express.js featuring structured API routing and end-to-end Razorpay payment gateway checkout and verification.',
    highlights: [
      'Structured Express.js server routes validating registration payloads and creating checkout orders.',
      'Integrated Razorpay payment gateway supporting online checkout and server-side payment verification.'
    ],
    stack: ['Node.js', 'Express.js', 'REST APIs', 'Razorpay', 'HTML5', 'CSS3', 'JavaScript'],
    image: 'assets/projects/event-pay-arch.svg',
    imageAlt: 'Workflow diagram for Event Payment Registration System with Express API and Razorpay verification',
    gallery: [
      {
        src: 'assets/projects/event-pay-arch.svg',
        label: 'Payment Workflow',
        caption: 'Four-step registration flow from attendee form to Express order creation, Razorpay checkout, and verification.'
      }
    ],
    metrics: [
      { value: 'Razorpay', label: 'Gateway Integration' },
      { value: 'Express.js', label: 'REST API Routing' },
      { value: 'End-to-End', label: 'Checkout & Verify Flow' }
    ],
    problem:
      'Managing paid college and community event registrations manually causes tracking errors and unverified payment screenshots.',
    approach: [
      'Built a clean registration UI connected to a Node.js and Express.js backend with dedicated order and verification routes.',
      'Integrated Razorpay checkout so attendees can complete online payments seamlessly and receive verified confirmation.'
    ],
    github: null,
    demo: null,
    note: 'Academic / Event Build'
  },
  {
    id: 'developer-portfolio',
    featured: false,
    title: 'Personal Developer Portfolio',
    category: 'fullstack',
    categoryLabel: 'Frontend · Design System',
    year: '2026',
    badge: 'Live Site',
    badgeLive: true,
    summary:
      'This website — rebuilt from scratch as a zero-build static site on GitHub Pages with custom light/dark design tokens, accessible case-study modals, real project screenshots, and a downloadable resume PDF.',
    highlights: [
      'Replaced 14 fragmented stylesheets, 11 JS files, and broken 0-byte assets with a clean semantic architecture.',
      'Honors prefers-color-scheme, prefers-reduced-motion, keyboard modal navigation, and WCAG AA contrast.'
    ],
    stack: ['HTML5', 'CSS3', 'Vanilla JS', 'SVG Diagrams', 'GitHub Pages'],
    image: 'assets/projects/portfolio-system.svg',
    imageAlt: 'Developer portfolio light and dark design system preview',
    gallery: [
      {
        src: 'assets/projects/portfolio-system.svg',
        label: 'Design System',
        caption: 'Custom CSS token system supporting crisp editorial light mode and obsidian dark mode without any build step.'
      }
    ],
    metrics: [
      { value: 'Zero-Build', label: 'Native GitHub Pages' },
      { value: '2 Themes', label: 'Light & Dark Tokens' },
      { value: 'Accessible', label: 'ARIA · Focus · Contrast' }
    ],
    problem:
      'The previous portfolio had placeholder links, zero-byte resume/favicon assets, slow loaders, and cluttered CSS/JS files that hid real shipped work.',
    approach: [
      'Rebuilt from scratch around verified GitHub projects, real screenshots, bespoke SVG architecture diagrams, and an executive portrait.',
      'Consolidated styling into a single maintainable stylesheet with persistent theme switching and clean responsive breakpoints.'
    ],
    github: 'https://github.com/Daksh2477/Portfolio',
    demo: 'https://daksh2477.github.io/Portfolio/',
    note: 'Open Source'
  }
];
