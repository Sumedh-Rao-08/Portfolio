export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  url: string;
  isPlaceholderUrl?: boolean;
  isPlaceholderDescription?: boolean;
  tags: string[];
  roleOrCategory: string;
}

export interface SocialLink {
  name: string;
  url: string;
  username: string;
  description: string;
  iconName: "github" | "linkedin" | "instagram";
}

export interface InstituteInfo {
  name: string;
  department: string;
  currentTerm: string;
  location: string;
  notes: string;
}

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    level: "Currently Learning" | "Proficient" | "Foundational" | "Exploring";
    description: string;
  }[];
}
