export type ProjectCategory =
  | "Development"
  | "AI"
  | "Design"
  | "Photography"
  | "Film";

export type ProjectType =
  | "Completed"
  | "Client"
  | "Personal"
  | "Experimental"
  | "In Progress"
  | "Sample Demo";

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  year: string;
  shortDescription: string;
  description: string;
  problemStatement?: string;
  objectives?: string[];
  creativeApproach?: string;
  process?: string;
  outcome?: string;
  coverImage: string;
  gallery: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  projectType: ProjectType;
  isDemo?: boolean;
  featured: boolean;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  longDescription: string;
  coverImage: string;
  features: string[];
  deliverables: string[];
  processSteps: { title: string; detail: string }[];
  published: boolean;
  sortOrder: number;
}

export type PhotoCategory =
  | "Portraits"
  | "Street"
  | "Nature"
  | "Travel"
  | "Lifestyle"
  | "Events";

export interface PhotoItem {
  id: string;
  title: string;
  imageUrl: string;
  thumbnailUrl: string;
  category: PhotoCategory;
  caption: string;
  camera?: string;
  lens?: string;
  location?: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  createdAt: string;
}

export type FilmCategory =
  | "Cinematography"
  | "Reels & Short-Form"
  | "Editing & Color"
  | "Commercial"
  | "Experimental";

export interface FilmItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  category: FilmCategory;
  duration?: string;
  year?: string;
  role?: string;
  featured: boolean;
  published: boolean;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  message: string;
  photo?: string;
  published: boolean;
}

export type EnquiryStatus =
  | "pending"
  | "contacted"
  | "in_progress"
  | "completed"
  | "archived";

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  description: string;
  referenceUrl?: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface SocialLinks {
  email: string;
  instagram: string;
  founderInstagram?: string;
  photographyInstagram?: string;
  youtube: string;
  linkedin: string;
  github: string;
}

export interface FounderInfo {
  name: string;
  role: string;
  bio: string;
  techBackground: string;
  creativeInterests: string;
  portraitUrl: string;
  portfolioUrl?: string;
  skills: string[];
  tools: string[];
}

export interface HomepageContent {
  heroTitle: string;
  heroTagline: string;
  heroSubtitle: string;
  introHeading: string;
  introBody: string;
  contactCtaHeading: string;
  contactCtaBody: string;
}

export interface SEOSettings {
  siteTitle: string;
  siteDescription: string;
  ogImage: string;
  canonicalUrl: string;
}

export interface SiteSettings {
  agencyName: string;
  tagline: string;
  contactEmail: string;
  socialLinks: SocialLinks;
  founderInformation: FounderInfo;
  homepageContent: HomepageContent;
  SEOSettings: SEOSettings;
  featuredProjectIds?: string[];
}

export interface AdminUser {
  uid: string;
  email?: string;
  role: "admin" | "super_admin";
  active: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  author: string;
  featured: boolean;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export type DesignCategory =
  | "Brand Identity"
  | "UI/UX"
  | "Posters"
  | "Social & Print"
  | "Motion & 3D";

export interface DesignItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: DesignCategory;
  client?: string;
  year?: string;
  tools?: string[];
  featured: boolean;
  published: boolean;
  sortOrder: number;
  createdAt: string;
}

export interface PlaygroundExperiment {
  id: string;
  title: string;
  category:
    | "AI Experiments"
    | "Interactive Web"
    | "Generative Visuals"
    | "UI/UX"
    | "Motion Graphics"
    | "Creative Coding";
  description: string;
  tech: string[];
  interactiveType: "shader-orb" | "particle-field" | "typography-kinetic" | "color-lab";
  year: string;
}
