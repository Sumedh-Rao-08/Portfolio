import { ProjectItem, SocialLink, InstituteInfo, SkillCategory } from "@/types";

export const personalInfo = {
  name: "Sumedh",
  tagline: "“Don’t go with the flow”",
  email: "sumedh.rao08@gmail.com",
  role: "First-Semester Computer Science Student",
  location: "Bengaluru, India",
  introduction:
    "Hello! I’m Sumedh, a first-semester Computer Science undergraduate at Bengaluru Institute of Technology in Bengaluru. Right now, I am strengthening my programming foundations in Java and C while expanding my practical skills in HTML and CSS. I am particularly drawn to web development and game development, where logic meets interactive design. Guided by the philosophy to “don’t go with the flow,” I enjoy taking the time to understand how systems work from first principles rather than just following trends. I’m eager to build purposeful software, learn through hands-on experimentation, and collaborate on exciting ideas.",
};

export const instituteInfo: InstituteInfo = {
  name: "Bengaluru Institute of Technology",
  department: "Department of Computer Science & Engineering",
  currentTerm: "1st Semester B.E. / B.Tech",
  location: "Bengaluru, Karnataka, India",
  notes:
    "Pursuing undergraduate studies with an emphasis on core computer science fundamentals, algorithmic problem solving, and software engineering disciplines.",
};

export const projects: ProjectItem[] = [
  {
    id: "clairfinance",
    title: "Clairfiinance",
    tagline: "Personal finance tracking & budgeting platform",
    description:
      "A personal finance management application engineered to track daily expenditures, categorize spending habits, and provide actionable budgeting clarity. Features clean data flow, intuitive breakdown metrics, and structured financial overview dashboards.",
    url: "https://github.com/Sumedh-Rao-08/clairfinance",
    isPlaceholderDescription: false,
    tags: ["Finance Tracking", "Budgeting", "Web Application", "Data Visualization"],
    roleOrCategory: "Web Application",
  },
  {
    id: "asha-dhwani",
    title: "ASHA-dhwani",
    tagline: "Digital voice & reporting initiative for community healthcare",
    description:
      "An assistive digital platform developed to empower ASHA (Accredited Social Health Activist) healthcare workers. Bridges communication and field record keeping through accessible audio feedback, structured health surveys, and automated patient data synchronization.",
    url: "https://github.com/Sumedh-Rao-08/ps2_bb2",
    isPlaceholderDescription: false,
    tags: ["Healthcare Tech", "Accessibility", "Community Health", "Audio UI"],
    roleOrCategory: "Healthcare Initiative",
  },
  {
    id: "hand-cricket-c",
    title: "C Terminal Game",
    tagline: "Interactive hand cricket simulation in C",
    description:
      "A terminal-based simulation of classic hand cricket developed in C. Implements procedural game-loop architecture, deterministic CPU decision-making, batting and bowling innings transitions, and real-time score calculation with an intuitive CLI interface.",
    url: "https://github.com/Sumedh-Rao-08/hand-cricket-c",
    isPlaceholderDescription: false,
    tags: ["C", "Game Logic", "Procedural Programming", "CLI Simulation"],
    roleOrCategory: "Game Development",
  },
];

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/Sumedh-Rao-08",
    username: "Sumedh-Rao-08",
    description: "Explore code repositories, terminal games, and ongoing experiments.",
    iconName: "github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/sumedh-rao-5728a9432/",
    username: "sumedh-rao-5728a9432",
    description: "Connect for academic networking, engineering discussions, and collaboration.",
    iconName: "linkedin",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/sumedh.rao/",
    username: "@sumedh.rao",
    description: "Personal updates, campus life, and creative interests.",
    iconName: "instagram",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages & Core Fundamentals",
    skills: [
      {
        name: "C",
        level: "Currently Learning",
        description: "Memory models, pointers, procedural logic, and terminal applications.",
      },
      {
        name: "Java",
        level: "Currently Learning",
        description: "Object-oriented programming, data structures, and foundational algorithms.",
      },
    ],
  },
  {
    category: "Web & Interface Foundations",
    skills: [
      {
        name: "HTML5 & CSS3",
        level: "Foundational",
        description: "Semantic page structure, responsive layouts, and modern visual styling.",
      },
    ],
  },
  {
    category: "Current Fields of Interest",
    skills: [
      {
        name: "Web Development",
        level: "Exploring",
        description: "Building responsive, user-friendly digital tools and modern web apps.",
      },
      {
        name: "Game Development",
        level: "Exploring",
        description: "Gameplay mechanics, state management, and interactive computer entertainment.",
      },
    ],
  },
];
