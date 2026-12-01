/**
 * Central portfolio configuration — edit content here.
 */
window.PORTFOLIO_CONFIG = {
  name: "Muhammad Muzammil",
  shortName: "Muzammil",
  title: "React Native Developer",
  experienceYears: 5,
  location: "Karachi, Pakistan",
  availability: "Available for freelance & full-time roles",
  availabilityAvailable: true,

  heroHeadline: "React Native Developer",
  heroDescription:
    "I build scalable Android and iOS apps with React Native — focused on clean architecture, Firebase, REST APIs, payments, and reliable third-party integrations.",

  aboutText: [
    "I'm a React Native developer with 5 years of experience shipping production mobile apps for Android and iOS.",
  ],
  aboutHighlights: [
    "Cross-platform Android & iOS apps with React Native",
    "Firebase auth, Firestore and realtime features",
    "REST APIs, payments, maps and third-party SDK integrations",
    "Clean, maintainable code ready for production release",
  ],

  resumePath: "assets/resume/Muhammad-Muzammil-CV.pdf",
  favicon: "assets/icons/favicon.jpg",

  contact: {
    email: "muzammilarain912@gmail.com",
    phone: "+923100012746",
    whatsapp: "923100012746",
    linkedin: "https://www.linkedin.com/in/muhammad-muzammil-2b9212217/",
    github: "https://github.com/Muzammil-Arain",
  },

  form: {
    formProvider: "formspree",
    formEndpoint: "",
  },

  whatsappPrefill:
    "Hi Muhammad, I found your portfolio and would like to discuss a React Native project.",

  seo: {
    title: "Muhammad Muzammil | React Native Developer",
    description:
      "React Native Developer with 5 years of experience building Android and iOS apps. Firebase, REST APIs, payments, and third-party integrations. Based in Karachi, Pakistan.",
    url: "https://muzammilreact-ecce8.web.app/",
  },

  skills: [
    {
      category: "Mobile",
      items: ["React Native", "Android", "iOS", "JavaScript", "TypeScript"],
    },
    {
      category: "Backend & Cloud",
      items: ["Firebase", "Cloud Firestore", "Authentication", "Realtime Database"],
    },
    {
      category: "APIs & Integrations",
      items: ["REST APIs", "Axios", "Third-party SDKs", "Google Maps", "Native Modules"],
    },
    {
      category: "Payments & Realtime",
      items: ["Stripe", "Apple Pay", "Google Pay", "Telr", "Agora", "Sockets"],
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "VS Code", "Cursor"],
    },
  ],

  experience: [
    {
      company: "CMolds",
      title: "React Native Developer",
      dates: "July 2025 — Present",
      location: "Karachi, Pakistan",
      highlights: [
        "Integrated Stripe, Apple Pay, Google Pay, and Telr payment flows.",
        "Built Google Maps live tracking and socket-based realtime updates.",
        "Shipped production apps including Walk Plus and SyncdFlow on Google Play.",
      ],
    },
    {
      company: "Intellexal Solutions",
      title: "Mid-Level React Native Developer",
      dates: "March 2022 — June 2025",
      location: "Karachi, Pakistan",
      highlights: [
        "Delivered booking, appointment, and social-style React Native apps.",
        "Integrated Agora video calling and multi-language support.",
        "Published eViale and other production apps on Google Play.",
      ],
    },
  ],

  process: [
    {
      step: "01",
      title: "Discovery & Requirements",
      description:
        "Clarify goals, users, features and constraints so we build the right product from day one.",
    },
    {
      step: "02",
      title: "Planning & Architecture",
      description:
        "Define structure, navigation, data flow and integrations for a maintainable React Native foundation.",
    },
    {
      step: "03",
      title: "Development & Integration",
      description:
        "Implement features, APIs, payments, maps and SDKs with clean, production-minded code.",
    },
    {
      step: "04",
      title: "Testing & Optimization",
      description:
        "Validate flows on Android and iOS, fix edge cases and tune performance before release.",
    },
    {
      step: "05",
      title: "Delivery & Support",
      description:
        "Ship confidently and stay available for updates, improvements and ongoing support.",
    },
  ],

  aiTools: [
    {
      name: "Cursor AI",
      purpose: "AI-assisted coding, refactors and multi-file feature implementation.",
    },
    {
      name: "ChatGPT",
      purpose: "Debugging strategies, technical research and implementation planning.",
    },
    {
      name: "Claude",
      purpose: "Code review, architecture discussion and careful multi-step problem solving.",
    },
    {
      name: "Google Gemini",
      purpose: "Alternative solution analysis and SDK/integration research.",
    },
    {
      name: "GitHub Copilot",
      purpose: "Inline suggestions and faster boilerplate for familiar patterns.",
    },
    {
      name: "Grok",
      purpose: "Quick technical Q&A and second-pass problem solving.",
    },
    {
      name: "DeepSeek",
      purpose: "Deeper reasoning for complex logic and optimization ideas.",
    },
    {
      name: "Pyright",
      purpose: "Static analysis support to catch type and contract issues early.",
    },
  ],

  aiToolsNote:
    "AI supports my workflow — I still review, validate, test and own every change I ship.",

  /**
   * Featured projects (Play Store verified).
   */
  projects: [
    {
      id: "syncedflow",
      title: "SyncdFlow",
      categoryLabel: "Fitness Business",
      image: "assets/images/projects/syncedflow.jpg",
      shortDescription:
        "Fitness management app for trainers — clients, sessions, payments, and reminders in one place.",
      technologies: ["React Native", "REST APIs", "Payments"],
      liveUrl: "https://play.google.com/store/apps/details?id=com.cmolds.syncedflow&hl=en",
      overview:
        "All-in-one fitness management app for personal trainers to manage clients, sessions, payments, and daily workflow.",
      role: "React Native Developer at CMolds",
      features: [
        "Client and session management",
        "Booking and rescheduling flows",
        "Payment and earnings tracking",
        "Realtime reminders",
      ],
    },
    {
      id: "walk-plus",
      title: "Walk Plus",
      categoryLabel: "Health & Fitness",
      image: "assets/images/projects/walkplus.jpg",
      shortDescription:
        "Walking and wellness app for daily tracking and healthy habit building.",
      technologies: ["React Native", "Google Fit", "HealthKit"],
      liveUrl: "https://play.google.com/store/apps/details?id=com.cmolds.walkplus&hl=en",
      overview:
        "A walking app focused on daily tracking and consistent wellness habits. Developed at CMolds.",
      role: "React Native Developer at CMolds",
      features: [
        "Daily walk tracking",
        "Progress-focused mobile UX",
        "Health data sync support",
      ],
    },
    {
      id: "hylpers",
      title: "Hylpers",
      categoryLabel: "Marketplace",
      image: "assets/images/projects/hylpers.jpg",
      shortDescription:
        "Marketplace app to find trusted local help or earn by offering skills.",
      technologies: ["React Native", "REST APIs", "Maps"],
      liveUrl: "https://play.google.com/store/apps/details?id=com.app.hylpers&hl=en",
      overview:
        "Hylpers connects people who need local help with skilled providers through a mobile marketplace experience.",
      role: "React Native developer",
      features: [
        "Find local help anytime",
        "Offer skills and earn",
        "Location-aware mobile UX",
      ],
    },
  ],

  footerTagline: "Built by Muhammad Muzammil.",
};
