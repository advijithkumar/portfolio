export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  tags: string[];
}

export const experiences: ExperienceItem[] = [
  {
    company: "ERP System Project",
    role: "Backend Architecture & Database Designer",
    period: "May 2026 – Present",
    location: "Tamil Nadu, India",
    description: "Developed robust backend modules using Node.js and Express.js with modular software architecture. Designed relational database schemas in PostgreSQL and implemented RESTful APIs for core enterprise operations.",
    tags: ["Node.js", "Express.js", "PostgreSQL", "REST APIs", "System Design"]
  },
  {
    company: "AD Ausway Apps",
    role: "Mobile App Developer (Flutter)",
    period: "Jan 2026 – Apr 2026",
    location: "Tamil Nadu, India",
    description: "Developed Flutter-based Driver and User applications integrating secure authentication, REST APIs, and role-based workflows with fully responsive mobile user interfaces.",
    tags: ["Flutter", "Dart", "REST APIs", "Mobile Dev", "Git"]
  },
  {
    company: "Intern CRM Project",
    role: "Frontend Developer (React)",
    period: "Nov 2025 – Dec 2025",
    location: "Tamil Nadu, India",
    description: "Built a fully responsive frontend for CRM operations using React.js and reusable component libraries. Integrated backend REST APIs and refined UI/UX flows.",
    tags: ["React.js", "JavaScript", "HTML", "CSS", "REST APIs"]
  }
];
