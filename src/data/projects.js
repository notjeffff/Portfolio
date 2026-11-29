export const featuredProjects = [
  {
    // CONFIDENTIAL: a patent application is in preparation (NOT filed).
    // Keep this entry at the level below. Do NOT add sensor models, feature extraction,
    // the classification method or compensation algorithms anywhere on the site.
    title: "Assistive Wearable Electronic Nose for Anosmia",
    period: "Team project · Ongoing",
    description: "An ESP32-based wearable that alerts people who cannot smell to smoke and gas leaks, spoiled or burning food, and body odour, using distinct vibration, light and sound patterns. Hygiene alerts are silent for privacy. I helped develop the original concept and oversaw the project.",
    highlights: [
      "On-device, offline classification",
      "Distinct vibration, light and sound alerts",
      "Silent hygiene alerts for privacy",
      "Prototype built; university-approved",
      "Patent application in preparation"
    ],
    techStack: ["ESP32", "Wearable", "On-device ML"],
    githubUrl: null
  },
  {
    title: "Kirubai Charitable Trust Website",
    period: "Pro bono · Team project",
    description: "Built a free website for a local charity trust, including an admin panel so staff can manage events, stories and gallery content.",
    techStack: ["Next.js", "React", "Tailwind", "Supabase"],
    githubUrl: null,
    liveUrl: "https://kirubaicharitabletrust.org/"
  },
  {
    title: "SpotHole AI",
    period: "Jan 2026 – present",
    description: "YOLOv8-based real-time road-hazard detection with custom preprocessing and data augmentation. A FastAPI backend serves model inference over REST, with a map interface that scores route risk from detection density.",
    highlights: [
      "Real-time YOLOv8 road-hazard detection",
      "Custom preprocessing and data augmentation",
      "FastAPI inference over REST",
      "Interactive map interface",
      "Route risk scored from detection density"
    ],
    techStack: ["Python", "YOLOv8", "FastAPI", "JavaScript"],
    githubUrl: "https://github.com/notjeffff/SpotHole-AI"
  },
  {
    title: "Women's Health Analytics & Risk Prediction",
    period: "Apr – May 2026",
    description: "Merged three healthcare datasets with feature engineering and SMOTE, then compared five ML models. SVM reached a macro F1 of 0.86 after tuning.",
    highlights: [
      "Three healthcare datasets merged",
      "Feature engineering",
      "SMOTE",
      "Five-model comparison (best: tuned SVM, macro F1 0.86)"
    ],
    techStack: ["Python", "Scikit-learn", "Tableau", "Octave"],
    githubUrl: "https://github.com/notjeffff/Women-s-Health-Analytics"
  },
];

export const otherProjects = [
  {
    title: "TurfArena",
    description: "Full stack sports turf booking platform with authentication, booking management and database driven slot availability.",
    techStack: ["Node.js", "Express.js", "MySQL", "JavaScript", "HTML", "CSS"],
    githubUrl: "https://github.com/notjeffff/TurfArena",
    liveUrl: null
  },
  {
    title: "BFS & DFS Visualizer",
    description: "An interactive graph traversal visualizer that demonstrates Breadth First Search (BFS) and Depth First Search (DFS). Users can create graphs, visualize traversal step by step, and better understand graph algorithms through animations.",
    techStack: ["JavaScript", "HTML", "CSS"],
    githubUrl: "https://github.com/notjeffff/BFS_DFS_VISUALISER",
    liveUrl: null
  }
];
