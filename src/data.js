import psoriasis from "@/assets/project-psoriasis.jpg";
import cathedra from "@/assets/cathedra.jpg";
import EmotionsJar from "@/assets/Emotions-Jar.jpg";
import Solarium from "@/assets/solarium-shutters-and-blinds.jpg";
import MovieVerse from "@/assets/MovieVerse.jpg";

export const NAV_LINKS = [
  { id: "home", label: "Home", path: "#home" },
  { id: "about", label: "About", path: "#about" },
  { id: "stack", label: "Stack", path: "#stack" },
  { id: "projects", label: "Projects", path: "#projects" },
  { id: "experience", label: "Experience", path: "#experience" },
  { id: "contact", label: "Contact", path: "#contact" },
];

export const STACK_GROUPS = [
  {
    title: "Frontend",
    items: ["React.js", "JavaScript", "Tailwind CSS", "HTML5", "CSS3", "Vite"],
  },
  {
    title: "Backend & AI",
    items: ["Python", "FastAPI", "TensorFlow", "Keras", "Supabase", "PostgreSQL"],
  },
  {
    title: "Programming Languages",
    items: ["Python", "JavaScript", "Java", "C++", "C"],
  },
  {
    title: "DevOps & Tools",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Vercel",
      "Netlify",
      "Hostinger",
      "Resend",
      "Hugging Face",
      "Selenium",
    ],
  },
];

export const PROJECT_CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "client", label: "Client Work" },
  { id: "fullstack", label: "AI & Full-Stack" },
  { id: "frontend", label: "Frontend & UI" },
];

export const PROJECTS = [
  {
    title: "Psoriasis AI",
    role: "AI Capstone · Full-Stack",
    category: "fullstack",
    year: "2026",
    featured: true,
    wide: true,
    image: psoriasis,
    description:
      "An AI-powered medical web application that detects psoriasis from skin images using deep learning and serves real-time predictions via FastAPI.",
    stack: [
      "React.js",
      "FastAPI",
      "Python",
      "TensorFlow",
      "Keras",
      "Supabase",
      "Netlify",
      "Hugging Face",
    ],
    features: [
      "Trained and deployed a deep learning model for real-time psoriasis detection from skin images",
      "Built a responsive React.js frontend integrated with a FastAPI inference backend",
      "Implemented secure authentication and persistent history tracking with Supabase",
      "Deployed across Netlify and Hugging Face Spaces for reliable public access",
    ],
    liveDemo: "https://psoriasisai.netlify.app/",
    github: "https://github.com/TalhaFarooq327/Psoriasis-AI",
  },
  {
    title: "Cathedra NYC",
    role: "Client Project",
    category: "client",
    year: "2026",
    featured: true,
    wide: false,
    image: cathedra,
    domain: "cathedra.nyc",
    description:
      "A modern, responsive salon web application built for a New York City client, pairing a refined visual identity with seamless Booksy appointment booking.",
    stack: ["React.js", "JavaScript", "HTML5", "CSS3", "Booksy Integration"],
    features: [
      "Developed a modern, responsive salon website with a premium design and user-friendly interface",
      "Integrated Booksy for seamless appointment booking and improved customer convenience",
      "Optimized website layout and visual presentation to strengthen the salon's online presence",
    ],
    liveDemo: "https://www.cathedra.nyc/",
    github: "https://github.com/TalhaFarooq327/Cathedra",
  },
  {
    title: "Solarium Shutters & Blinds",
    role: "Client Project",
    category: "client",
    year: "2026",
    featured: true,
    wide: false,
    image: Solarium,
    description:
      "A luxury bespoke shutters & blinds web platform featuring a full product showcase, quote request system, and automated dual-email lead dispatch.",
    stack: ["React.js", "Vite", "Tailwind CSS", "JavaScript", "Resend API", "Hostinger"],
    features: [
      "Custom hash-based routing without third-party routers for smooth navigation across product pages and views",
      "Deep-dive product pages with image carousels, tabbed specs, and lightbox previews",
      "Automated quote system with dual email dispatch for instant admin lead alerts and branded customer confirmations",
    ],
    liveDemo: "https://solarium-shutters-and-blinds.vercel.app/",
    github: "https://github.com/TalhaFarooq327/Solarium-shutters-and-blinds",
  },
  {
    title: "MovieVerse",
    role: "Frontend App",
    category: "frontend",
    year: "2025",
    featured: false,
    wide: false,
    image: MovieVerse,
    description:
      "A movie discovery and streaming web application featuring real-time search, genre filtering, trailers, recommendations, and a custom HD player.",
    stack: ["React.js", "Vite", "Vanilla CSS", "JavaScript", "TMDB API", "VidSrc API", "Vercel"],
    features: [
      "Integrated the TMDB API for trending titles, genre filtering, real-time search, cast, trailers, and recommendations",
      "Built a custom multi-server player with reload controls, automatic server switching, and Cinema Mode",
      "Implemented responsive navigation, a glassmorphic mobile menu, skeleton loading states, and smooth UI animations",
    ],
    liveDemo: "https://movie-verse-silk.vercel.app/",
    github: "https://github.com/TalhaFarooq327/Movie-Verse",
  },
  {
    title: "Emotions Jar",
    role: "Interactive UI",
    category: "frontend",
    year: "2025",
    featured: false,
    wide: false,
    image: EmotionsJar,
    description:
      "A reflective web app that pairs emotional states with relevant Quranic verses through mood-driven themes and accessible micro-interactions.",
    stack: ["React.js", "Vite", "JavaScript", "CSS"],
    features: [
      "Matches user-selected emotional states to curated verses using a randomized selection engine",
      "Dynamic emotion-specific color themes paired with calm, accessible UI transitions",
      "Lightweight responsive design built for quick mobile and desktop reflection",
    ],
    liveDemo: "https://emotions-jar.vercel.app/",
    github: "https://github.com/TalhaFarooq327/Emotions-Jar",
  },
];

export const TIMELINE = [
  {
    period: "2026 — Present",
    title: "Freelance Frontend Developer",
    org: "Cathedra NYC (Client Project)",
    body: "Designed and shipped a responsive NYC salon website in React with integrated Booksy appointment scheduling and refined brand presentation.",
  },
  {
    period: "2026 — Present",
    title: "Freelance Web Developer",
    org: "Solarium Shutters and Blinds",
    body: "Building a bespoke product showcase and lead-generation platform with interactive galleries and automated dual-email dispatch via Resend.",
  },
  {
    period: "2025 — 2026",
    title: "AI Capstone Engineer",
    org: "Psoriasis AI (Final Year Project)",
    body: "Trained a TensorFlow and Keras skin-classification model, deployed through a FastAPI inference API, Supabase backend, and React frontend.",
  },
  {
    period: "2022 — 2026",
    title: "B.S. Software Engineering",
    org: "University of Management and Technology, Lahore",
    body: "Built strong foundations in algorithms, software design, databases, and full-stack web engineering while shipping production projects.",
  },
];

export const CONTACTS = {
  email: "talhafarooq327@gmail.com",
  github: "https://github.com/TalhaFarooq327",
  linkedin: "https://linkedin.com/in/talha-farooq327",
};
