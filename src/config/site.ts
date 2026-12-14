import type {
  FilmItem,
  PhotoItem,
  PlaygroundExperiment,
  Project,
  ServiceItem,
  SiteSettings,
} from "@/types";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  agencyName: "THE KRISHYN",
  tagline: "Beyond Code. Beyond Creativity.",
  contactEmail: "hello@thekrishyn.com",
  socialLinks: {
    email: "hello@thekrishyn.com",
    instagram: "https://instagram.com/the_krishyn",
    youtube: "https://youtube.com/@the_krishyn",
    linkedin: "https://www.linkedin.com/in/suman-krishna-7a17a6275",
    github: "https://github.com/krishnaaidev",
  },
  founderInformation: {
    name: "Suman Krishna",
    role: "Founder & Multidisciplinary Creator",
    bio: "Suman Krishna is the founder of The Krishyn — an independent digital creative studio built at the intersection of software engineering, artificial intelligence, and visual storytelling. Working across code, design, photography, and cinema, he approaches every project as both an engineering problem and an artistic composition.",
    techBackground:
      "Focused on modern full-stack web and mobile architectures, TypeScript, React, Next.js, and applied AI/ML systems that turn complex capabilities into intuitive human-centered products.",
    creativeInterests:
      "Passionate about editorial art direction, street and portrait photography, atmospheric cinematography, color grading, and interactive 3D web experiments.",
    portraitUrl: "/images/founder-suman-krishna.jpg",
    portfolioUrl: "https://sumankrishnaportfolio.netlify.app",
    skills: [
      "Full-Stack Engineering",
      "AI & ML Integration",
      "Creative Direction",
      "UI/UX Architecture",
      "Cinematography",
      "Color Grading & Post",
      "Brand Identity",
      "Editorial Photography",
    ],
    tools: [
      "Next.js & React",
      "TypeScript",
      "Three.js / R3F",
      "Firebase",
      "Python & AI SDKs",
      "Figma",
      "DaVinci Resolve",
      "Lightroom & Premiere",
    ],
  },
  homepageContent: {
    heroTitle: "THE KRISHYN.",
    heroTagline: "Beyond Code. Beyond Creativity.",
    heroSubtitle:
      "We build digital experiences, engineer intelligent solutions and create visual stories.",
    introHeading: "A creative studio for a digital-first world.",
    introBody:
      "At The Krishyn, engineering precision meets visual craft. We unite full-stack web and mobile development, applied artificial intelligence, graphic design, photography, and cinema into cohesive digital experiences built with intent.",
    contactCtaHeading: "Have an idea? Let's make it real.",
    contactCtaBody:
      "Whether you need a digital product, an AI solution, a creative identity or a visual story, let's build something meaningful.",
  },
  SEOSettings: {
    siteTitle: "THE KRISHYN — Beyond Code. Beyond Creativity.",
    siteDescription:
      "The Krishyn is an independent multidisciplinary digital creative studio founded by Suman Krishna, combining web & app development, AI solutions, brand design, photography, and cinematography.",
    ogImage: "/images/og-cover.svg",
    canonicalUrl: "https://thekrishyn.com",
  },
};

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "service-web-app",
    title: "Web & App Development",
    slug: "web-and-app-development",
    tagline: "Resilient, high-craft digital products engineered for scale.",
    description:
      "Custom web platforms, interactive experiences, and mobile applications built with modern architectures, clean code, and fluid motion.",
    longDescription:
      "We architect and ship fast, accessible, and maintainable web and mobile applications. From editorial brand flagships and 3D WebGL experiences to full-stack SaaS platforms backed by real-time cloud infrastructure, every build is engineered for performance and longevity.",
    coverImage: "/images/service-web.svg",
    features: [
      "Next.js & React App Router Architecture",
      "Cross-Platform Mobile Applications",
      "Interactive 3D & Motion Experiences",
      "Firebase & Cloud Backend Engineering",
      "Performance & Core Web Vitals Optimization",
    ],
    deliverables: [
      "Technical Architecture & System Design",
      "Responsive Frontend & Design System",
      "Secure API & Database Integration",
      "Deployment, CI/CD & Documentation",
    ],
    processSteps: [
      {
        title: "Discovery & Architecture",
        detail: "Aligning product goals, user flows, data models, and technical stack.",
      },
      {
        title: "Interactive Prototyping",
        detail: "Validating layout rhythm, typography, and motion before full build.",
      },
      {
        title: "Engineering & Integration",
        detail: "Building modular TypeScript components, APIs, and cloud persistence.",
      },
      {
        title: "QA & Launch",
        detail: "Testing responsiveness, accessibility, security rules, and Core Web Vitals.",
      },
    ],
    published: true,
    sortOrder: 1,
  },
  {
    id: "service-ai-solutions",
    title: "AI & Intelligent Solutions",
    slug: "ai-and-intelligent-solutions",
    tagline: "Applied machine learning and AI-native product workflows.",
    description:
      "Practical AI integrations, intelligent automation, custom assistants, and AI-powered digital products tailored to real workflows.",
    longDescription:
      "We design and integrate intelligent systems that go beyond novelty. Whether building domain-specific AI assistants, semantic search pipelines, multimodal content tools, or automated operational workflows, we focus on reliability, latency, and thoughtful human-AI interaction.",
    coverImage: "/images/service-ai.svg",
    features: [
      "LLM & Multimodal Application Engineering",
      "Retrieval-Augmented Generation (RAG)",
      "Workflow Automation & Agentic Pipelines",
      "Custom AI Product Interfaces",
      "Prompt & Evaluation Architecture",
    ],
    deliverables: [
      "AI Feasibility & Workflow Mapping",
      "Model Integration & API Layer",
      "Guardrails, Validation & Rate Limiting",
      "Interactive Product UI",
    ],
    processSteps: [
      {
        title: "Problem Framing",
        detail: "Identifying where intelligence creates measurable leverage.",
      },
      {
        title: "Pipeline Design",
        detail: "Designing retrieval, structured outputs, and fallback logic.",
      },
      {
        title: "Interface Craft",
        detail: "Making AI interactions transparent, responsive, and intuitive.",
      },
      {
        title: "Evaluation & Hardening",
        detail: "Testing edge cases, latency, and cost efficiency.",
      },
    ],
    published: true,
    sortOrder: 2,
  },
  {
    id: "service-graphic-brand",
    title: "Graphic & Brand Design",
    slug: "graphic-and-brand-design",
    tagline: "Visual identities with clarity, restraint, and character.",
    description:
      "Brand systems, editorial typography, visual direction, and digital design languages crafted to make ideas unmistakable.",
    longDescription:
      "Strong brands are built on clear thinking and disciplined visual systems. We craft logos, typographic hierarchies, color systems, social templates, and art direction guidelines that translate effortlessly across digital products, print, and motion.",
    coverImage: "/images/service-design.svg",
    features: [
      "Brand Identity & Logomark Systems",
      "Typography & Color Direction",
      "UI/UX Design Systems in Figma",
      "Editorial Layouts & Poster Design",
      "Digital Campaign Visuals",
    ],
    deliverables: [
      "Brand Strategy & Visual Territory",
      "Logo Suite & Typography System",
      "Comprehensive Brand Guidelines",
      "Production-Ready Design Assets",
    ],
    processSteps: [
      {
        title: "Research & Positioning",
        detail: "Understanding audience, cultural context, and visual differentiation.",
      },
      {
        title: "Visual Exploration",
        detail: "Exploring typographic voices, grids, and symbolic directions.",
      },
      {
        title: "System Refinement",
        detail: "Building scalable rules for color, spacing, and imagery.",
      },
      {
        title: "Asset Handover",
        detail: "Delivering organized vector, Figma, and web-ready packages.",
      },
    ],
    published: true,
    sortOrder: 3,
  },
  {
    id: "service-photography",
    title: "Photography",
    slug: "photography",
    tagline: "Editorial, portrait, street, and brand photography with atmosphere.",
    description:
      "Intentional still imagery spanning portraits, editorial stories, products, travel, and live events with refined color and composition.",
    longDescription:
      "Every frame is an exercise in light, timing, and narrative restraint. We produce editorial portraits, brand imagery, street and documentary series, and event coverage—delivered with meticulous post-processing and web-optimized formats.",
    coverImage: "/images/service-photo.svg",
    features: [
      "Editorial & Creative Portraits",
      "Brand & Product Stills",
      "Street & Documentary Series",
      "Travel & Lifestyle Visuals",
      "Event Coverage & Curation",
    ],
    deliverables: [
      "Creative Direction & Shot List",
      "On-Location or Studio Production",
      "Color-Graded High-Res Stills",
      "Web & Social Optimized Exports",
    ],
    processSteps: [
      {
        title: "Concept & Moodboard",
        detail: "Defining lighting mood, locations, and visual references.",
      },
      {
        title: "Production",
        detail: "Capturing natural, expressive frames with intentional framing.",
      },
      {
        title: "Curation & Retouching",
        detail: "Selecting the strongest narrative sequence and refining tone.",
      },
      {
        title: "Delivery",
        detail: "High-resolution masters alongside lightweight web derivatives.",
      },
    ],
    published: true,
    sortOrder: 4,
  },
  {
    id: "service-videography",
    title: "Videography & Cinematography",
    slug: "videography-and-cinematography",
    tagline: "Cinematic motion storytelling engineered for attention.",
    description:
      "Narrative brand films, visual reels, documentary shorts, and atmospheric cinematography crafted with deliberate camera movement and lighting.",
    longDescription:
      "Motion brings emotion and rhythm to a story. From pre-production storyboarding to cinema-camera capture, sound design, and pacing, we produce films and short-form visual pieces that linger long after the final frame.",
    coverImage: "/images/service-film.svg",
    features: [
      "Brand Films & Visual Essays",
      "Short-Form Reels & Campaign Cuts",
      "Documentary & Founder Stories",
      "Lighting & Camera Direction",
      "Location & Studio Production",
    ],
    deliverables: [
      "Treatment & Storyboard",
      "4K+ Cinema Capture",
      "Mastered 16:9 & 9:16 Deliverables",
      "Clean Audio & Soundscape",
    ],
    processSteps: [
      {
        title: "Pre-Production",
        detail: "Scripting, visual treatments, location scouting, and shot planning.",
      },
      {
        title: "Principal Photography",
        detail: "Capturing deliberate framing, natural light, and dynamic movement.",
      },
      {
        title: "Assembly & Rhythm",
        detail: "Shaping narrative pacing and emotional arc.",
      },
      {
        title: "Finishing",
        detail: "Color grading, sound mixing, and multi-aspect exports.",
      },
    ],
    published: true,
    sortOrder: 5,
  },
  {
    id: "service-video-editing",
    title: "Video Editing & Post Production",
    slug: "video-editing-and-post-production",
    tagline: "Precision editorial pacing, color grading, and motion craft.",
    description:
      "Transforming raw footage into cohesive, high-impact visual stories through rhythmic editing, filmic color grading, and sound design.",
    longDescription:
      "Post-production is where a film discovers its final voice. We offer end-to-end editorial cutting, DaVinci Resolve color grading, subtle motion graphics, typography overlays, and audio mastering for creators, brands, and studios.",
    coverImage: "/images/service-post.svg",
    features: [
      "Narrative & Commercial Editing",
      "Filmic Color Grading (DaVinci Resolve)",
      "Sound Design & Audio Mastering",
      "Title Design & Motion Graphics",
      "Multi-Platform Aspect Delivery",
    ],
    deliverables: [
      "Rough & Fine Editorial Cuts",
      "Custom Color Pipeline & LUTs",
      "Sound-Mixed Master Exports",
      "Social Cutdowns & Captions",
    ],
    processSteps: [
      {
        title: "Ingest & Selects",
        detail: "Organizing footage, syncing audio, and pulling standout takes.",
      },
      {
        title: "Narrative Cut",
        detail: "Building rhythm, tension, and visual flow.",
      },
      {
        title: "Color & Sound",
        detail: "Balancing skin tones, contrast curves, and immersive audio.",
      },
      {
        title: "Mastering",
        detail: "Exporting crisp masters tailored for web, cinema, and social.",
      },
    ],
    published: true,
    sortOrder: 6,
  },
];

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "demo-project-1",
    title: "Aether — Spatial Audio & AI Studio",
    slug: "aether-spatial-audio-ai-studio",
    category: "AI",
    year: "2026",
    shortDescription:
      "[Sample Demo] An AI-assisted soundscape composition interface combining generative synthesis with a dark editorial workspace.",
    description:
      "This clearly labelled sample concept demonstrates how The Krishyn approaches AI-native product design: pairing low-latency intelligent workflows with tactile, distraction-free dark UI.",
    problemStatement:
      "Creators often struggle with fragmented audio generation tools that feel overly technical and visually cluttered.",
    objectives: [
      "Unify prompt-driven synthesis and timeline editing in one minimal interface.",
      "Maintain sub-second visual feedback during parameter modulation.",
      "Establish a calm, studio-grade dark aesthetic.",
    ],
    creativeApproach:
      "We designed a modular canvas inspired by hardware synthesizers, using high-contrast lime accents strictly for active signal paths.",
    process:
      "Prototyped in Figma, engineered with Next.js, TypeScript, Web Audio API, and streaming AI endpoints.",
    outcome:
      "Sample concept ready to be replaced with your live case studies via the Admin Dashboard.",
    coverImage: "/images/project-ai.svg",
    gallery: ["/images/project-ai.svg", "/images/service-ai.svg"],
    technologies: ["Next.js", "TypeScript", "Web Audio", "Tailwind CSS", "AI SDK"],
    liveUrl: "",
    githubUrl: "",
    projectType: "Sample Demo",
    isDemo: true,
    featured: true,
    published: true,
    createdAt: "2026-02-10T10:00:00.000Z",
    updatedAt: "2026-02-10T10:00:00.000Z",
  },
  {
    id: "demo-project-2",
    title: "Monolith — Editorial Commerce Platform",
    slug: "monolith-editorial-commerce-platform",
    category: "Development",
    year: "2026",
    shortDescription:
      "[Sample Demo] A high-contrast architectural storefront built with Next.js App Router, fluid page transitions, and edge-cached media.",
    description:
      "A sample full-stack web architecture showcase illustrating how editorial storytelling and fast e-commerce performance coexist without compromise.",
    problemStatement:
      "Traditional storefronts sacrifice brand atmosphere for generic grid templates.",
    objectives: [
      "Deliver magazine-grade typography alongside instant product filtering.",
      "Achieve smooth Lenis scrolling and zero layout shift.",
    ],
    creativeApproach:
      "Alternating Midnight Black and Ivory sections create natural visual pacing between lookbook storytelling and product specs.",
    process:
      "Built with Next.js, Framer Motion, Tailwind CSS, and Firestore-backed inventory management.",
    outcome:
      "Sample concept — replaceable anytime from /admin/projects.",
    coverImage: "/images/project-dev.svg",
    gallery: ["/images/project-dev.svg", "/images/service-web.svg"],
    technologies: ["Next.js", "React", "TypeScript", "Framer Motion", "Firebase"],
    liveUrl: "",
    githubUrl: "",
    projectType: "Sample Demo",
    isDemo: true,
    featured: true,
    published: true,
    createdAt: "2026-01-22T10:00:00.000Z",
    updatedAt: "2026-01-22T10:00:00.000Z",
  },
  {
    id: "demo-project-3",
    title: "Kinetix — Brand Identity & Motion System",
    slug: "kinetix-brand-identity-motion-system",
    category: "Design",
    year: "2025",
    shortDescription:
      "[Sample Demo] A complete typographic identity, grid system, and kinetic poster series for a contemporary design summit.",
    description:
      "A sample brand identity exploration highlighting bold grotesk typography, restrained color discipline, and modular digital assets.",
    problemStatement:
      "Design events need a visual system that scales from 4K stage backdrops to mobile schedules.",
    objectives: [
      "Create a recognizable geometric mark and variable type hierarchy.",
      "Design motion-ready social and web templates.",
    ],
    creativeApproach:
      "Strict Swiss grid proportions disrupted by single electric-lime kinetic accents.",
    process:
      "Developed through iterative typographic studies, vector construction, and motion prototypes.",
    outcome:
      "Sample concept — replace or edit via the Admin Dashboard.",
    coverImage: "/images/project-design.svg",
    gallery: ["/images/project-design.svg", "/images/service-design.svg"],
    technologies: ["Figma", "Typography", "Motion Design", "Design Systems"],
    liveUrl: "",
    githubUrl: "",
    projectType: "Sample Demo",
    isDemo: true,
    featured: true,
    published: true,
    createdAt: "2025-11-15T10:00:00.000Z",
    updatedAt: "2025-11-15T10:00:00.000Z",
  },
  {
    id: "demo-project-4",
    title: "Nocturne — Dusk Street & Portrait Study",
    slug: "nocturne-dusk-street-portrait-study",
    category: "Photography",
    year: "2025",
    shortDescription:
      "[Sample Demo] A curated visual series exploring available light, shadow geometry, and quiet human moments after sunset.",
    description:
      "A sample photography case study demonstrating how visual series are presented with narrative context, camera notes, and editorial sequencing.",
    problemStatement:
      "Low-light street photography often loses tonal nuance when compressed aggressively for the web.",
    objectives: [
      "Preserve deep shadow detail and natural skin tones.",
      "Sequence frames to build an atmospheric narrative.",
    ],
    creativeApproach:
      "Minimalist dark presentation that lets each frame breathe without visual noise.",
    process:
      "Captured on prime lenses, graded with subtle film-emulation curves, and exported in responsive formats.",
    outcome:
      "Sample concept — upload your own photography and case studies in /admin.",
    coverImage: "/images/project-photo.svg",
    gallery: ["/images/project-photo.svg", "/images/service-photo.svg"],
    technologies: ["Editorial Photography", "Color Grading", "Lightroom"],
    liveUrl: "",
    githubUrl: "",
    projectType: "Sample Demo",
    isDemo: true,
    featured: false,
    published: true,
    createdAt: "2025-10-04T10:00:00.000Z",
    updatedAt: "2025-10-04T10:00:00.000Z",
  },
];

export const DEFAULT_PHOTOS: PhotoItem[] = [
  {
    id: "demo-photo-1",
    title: "Silent Architecture",
    imageUrl: "/images/photo-1.svg",
    thumbnailUrl: "/images/photo-1.svg",
    category: "Street",
    caption: "Sample study in brutalist shadow geometry and late-afternoon light.",
    camera: "Full-Frame Mirrorless",
    lens: "35mm f/1.4",
    location: "Urban Study",
    featured: true,
    published: true,
    sortOrder: 1,
    createdAt: "2026-01-10T10:00:00.000Z",
  },
  {
    id: "demo-photo-2",
    title: "Monochrome Portrait",
    imageUrl: "/images/photo-2.svg",
    thumbnailUrl: "/images/photo-2.svg",
    category: "Portraits",
    caption: "Sample editorial portrait exploring directional window light.",
    camera: "Full-Frame Mirrorless",
    lens: "85mm f/1.8",
    location: "Studio",
    featured: true,
    published: true,
    sortOrder: 2,
    createdAt: "2026-01-12T10:00:00.000Z",
  },
  {
    id: "demo-photo-3",
    title: "Misty Ridge",
    imageUrl: "/images/photo-3.svg",
    thumbnailUrl: "/images/photo-3.svg",
    category: "Nature",
    caption: "Sample landscape frame capturing dawn fog across mountain contours.",
    camera: "Full-Frame Mirrorless",
    lens: "50mm f/1.8",
    location: "Highlands",
    featured: true,
    published: true,
    sortOrder: 3,
    createdAt: "2026-01-15T10:00:00.000Z",
  },
  {
    id: "demo-photo-4",
    title: "Transit After Rain",
    imageUrl: "/images/photo-4.svg",
    thumbnailUrl: "/images/photo-4.svg",
    category: "Travel",
    caption: "Sample travel frame with neon reflections on wet asphalt.",
    camera: "Full-Frame Mirrorless",
    lens: "24mm f/1.4",
    location: "Night Transit",
    featured: true,
    published: true,
    sortOrder: 4,
    createdAt: "2026-01-18T10:00:00.000Z",
  },
  {
    id: "demo-photo-5",
    title: "Studio Craft",
    imageUrl: "/images/photo-5.svg",
    thumbnailUrl: "/images/photo-5.svg",
    category: "Lifestyle",
    caption: "Sample lifestyle frame documenting creative process in natural light.",
    camera: "Full-Frame Mirrorless",
    lens: "35mm f/1.4",
    location: "Workspace",
    featured: false,
    published: true,
    sortOrder: 5,
    createdAt: "2026-01-20T10:00:00.000Z",
  },
  {
    id: "demo-photo-6",
    title: "Stage Atmosphere",
    imageUrl: "/images/photo-6.svg",
    thumbnailUrl: "/images/photo-6.svg",
    category: "Events",
    caption: "Sample event frame capturing live stage haze and silhouette.",
    camera: "Full-Frame Mirrorless",
    lens: "70-200mm f/2.8",
    location: "Live Venue",
    featured: false,
    published: true,
    sortOrder: 6,
    createdAt: "2026-01-24T10:00:00.000Z",
  },
];

export const DEFAULT_FILMS: FilmItem[] = [
  {
    id: "demo-film-1",
    title: "Beyond Code — Studio Reel (Sample)",
    description:
      "A sample showreel placeholder demonstrating widescreen 16:9 playback, cinema metadata, and category filtering. Replace with your YouTube, Vimeo, or self-hosted film URL in the Admin Dashboard.",
    thumbnail: "/images/film-1.svg",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    category: "Cinematography",
    duration: "01:45",
    year: "2026",
    role: "Direction, Cinematography & Edit",
    featured: true,
    published: true,
    createdAt: "2026-02-01T10:00:00.000Z",
  },
  {
    id: "demo-film-2",
    title: "Kinetic Rhythm — Short-Form Cut (Sample)",
    description:
      "Sample short-form reel showcasing rhythmic editorial pacing, sound design, and crisp motion typography.",
    thumbnail: "/images/film-2.svg",
    videoUrl: "https://vimeo.com/76979871",
    category: "Reels & Short-Form",
    duration: "00:48",
    year: "2026",
    role: "Editing & Sound Design",
    featured: false,
    published: true,
    createdAt: "2026-01-25T10:00:00.000Z",
  },
  {
    id: "demo-film-3",
    title: "Tonal Study — Color Grading Breakdown (Sample)",
    description:
      "Sample post-production showcase highlighting filmic contrast curves, skin-tone balance, and atmospheric grading.",
    thumbnail: "/images/film-3.svg",
    videoUrl: "https://vimeo.com/76979871",
    category: "Editing & Color",
    duration: "01:12",
    year: "2025",
    role: "Colorist & Post-Production",
    featured: false,
    published: true,
    createdAt: "2025-12-12T10:00:00.000Z",
  },
];

export const PLAYGROUND_EXPERIMENTS: PlaygroundExperiment[] = [
  {
    id: "exp-shader-orb",
    title: "Harmonic Wireframe Resonance",
    category: "Generative Visuals",
    description:
      "Interactive mathematical surface reacting to cursor velocity and harmonic oscillation.",
    tech: ["Canvas 2D", "Trigonometry", "Pointer Events"],
    interactiveType: "shader-orb",
    year: "2026",
  },
  {
    id: "exp-particle-field",
    title: "Constellation Vector Field",
    category: "Creative Coding",
    description:
      "Real-time spatial particle network with proximity connections and gentle magnetic repulsion.",
    tech: ["TypeScript", "HTML5 Canvas", "Spatial Physics"],
    interactiveType: "particle-field",
    year: "2026",
  },
  {
    id: "exp-kinetic-type",
    title: "Kinetic Variable Typography",
    category: "UI/UX",
    description:
      "Interactive typographic playground testing letter-spacing, weight, and editorial contrast.",
    tech: ["CSS Variables", "Framer Motion", "Space Grotesk"],
    interactiveType: "typography-kinetic",
    year: "2026",
  },
  {
    id: "exp-color-lab",
    title: "Chromatic Contrast Lab",
    category: "Motion Graphics",
    description:
      "Live palette & luminance tester built around The Krishyn's Midnight, Ivory, and Electric Lime system.",
    tech: ["WCAG Contrast", "Interactive Tokens", "React"],
    interactiveType: "color-lab",
    year: "2026",
  },
];

export const SERVICE_FORM_OPTIONS = [
  "Web & App Development",
  "AI & Intelligent Solutions",
  "Graphic & Brand Design",
  "Photography",
  "Videography & Cinematography",
  "Video Editing & Post Production",
  "Other",
] as const;
