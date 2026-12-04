// Content comes from Sakyath's two resumes. Each track keeps its own resume's wording.
// CONFIRM BEFORE PUBLISHING: the resumes disagree on Prosper Overseas (title and dates).
export type Track = "dev" | "qa";

export const profile = {
  name: "Sakyath Bonagiri",
  email: "bonagirisakyath@gmail.com",
  phone: "+91 7396417317",
  location: "Hyderabad, India",
  // Add real URLs when supplied; empty strings hide the link.
  linkedin: "",
  github: "",
};

export const trackMeta: Record<Track, { index: string; label: string; short: string; role: string; blurb: string }> = {
  dev: {
    index: "01",
    label: "Development Engineering",
    short: "Development",
    role: "Full Stack Developer",
    blurb: "Responsive React interfaces, Java and Spring Boot services, REST APIs and MySQL data layers, built to work together end to end.",
  },
  qa: {
    index: "02",
    label: "Quality Assurance & Automation",
    short: "Quality",
    role: "QA Automation Engineer",
    blurb: "Structured manual testing, test case design, API validation and automation with Selenium and Playwright, so releases ship stable.",
  },
};

export const skills: Record<Track, { title: string; items: string[] }[]> = {
  dev: [
    { title: "Frontend Development", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Bootstrap"] },
    { title: "Backend Development", items: ["Java", "Spring Boot", "REST APIs", "Object-Oriented Programming", "MVC Architecture"] },
    { title: "Database", items: ["MySQL", "SQL Server"] },
    { title: "Tools", items: ["Postman", "Git"] },
  ],
  qa: [
    { title: "Testing Practice", items: ["Manual Testing", "Functional Testing", "Regression Testing", "Smoke Testing", "Sanity Testing"] },
    { title: "Automation", items: ["Selenium", "Playwright", "Java", "TypeScript"] },
    { title: "Quality Process", items: ["Test Case Design", "Bug Life Cycle", "API Testing", "Cross-browser Testing"] },
    { title: "Data & Tools", items: ["SQL", "MySQL", "Postman", "Git"] },
  ],
};

export type Job = { company: string; role: string; period: string; points: string[] };

export const experience: Record<Track, Job[]> = {
  dev: [
    {
      company: "Prosper Overseas",
      role: "Full Stack Developer",
      period: "Jul 2025 – Feb 2026",
      points: [
        "Built and maintained full-stack web applications with Java, Spring Boot, React.js and MySQL.",
        "Integrated dynamic UI with REST APIs and database operations for smooth data flow.",
        "Debugged and optimised frontend and backend modules to improve performance and user experience.",
        "Developed responsive interfaces using reusable, component-based React architecture.",
        "Designed and integrated RESTful APIs between frontend, backend and database layers.",
      ],
    },
    {
      company: "AICTE – TechSaksham",
      role: "Internship",
      period: "Aug 2024 – Jan 2025",
      points: [
        "Took part in the Transformative Learning with TechSaksham programme.",
        "Collaborated on a real-world web application for housing society operations.",
        "Worked on backend tasks: user logins, resident records and maintenance workflows.",
        "Gained hands-on exposure to frontend design, API integration and deployment.",
      ],
    },
  ],
  qa: [
    {
      company: "Prosper Overseas",
      role: "QA Internship",
      period: "Jul 2025 – Dec 2025",
      points: [
        "Performed manual testing to validate functionality, UI behaviour and business requirements.",
        "Designed test cases for CRUD operations, validating backend data with SQL queries.",
        "Logged and tracked defects through the Bug Life Cycle and re-tested fixes with developers.",
        "Ran functional, regression, smoke and sanity cycles after feature updates and fixes.",
        "Validated REST APIs in Postman for correct request–response behaviour.",
      ],
    },
    {
      company: "AICTE – TechSaksham",
      role: "Internship",
      period: "Aug 2024 – Jan 2025",
      points: [
        "Manually tested a real-world web application against business and technical requirements.",
        "Wrote test scenarios for authentication, resident management and maintenance workflows.",
        "Ran functional, regression, smoke and sanity testing to keep the application stable.",
        "Worked with developers to analyse defects and verify fixes.",
      ],
    },
  ],
};

export type Project = {
  title: string;
  kicker: string;
  description: string;
  points: string[];
  tech: string[];
  links: { label: string; href: string }[];
  github?: string;
};

export const projects: Record<Track, Project[]> = {
  dev: [
    {
      title: "Prosper Overseas & ReferStudy",
      kicker: "Web Platforms",
      description: "Web platforms supporting overseas education and study-abroad services.",
      points: [
        "Developed responsive React interfaces",
        "Integrated REST APIs",
        "Backend functionality with Java and Spring Boot",
        "MySQL database operations",
        "Improved application workflows and UX",
      ],
      tech: ["Java", "Spring Boot", "React.js", "JavaScript", "MySQL", "REST APIs"],
      links: [
        { label: "Prosper Overseas", href: "https://www.prosperoverseas.com/" },
        { label: "ReferStudy", href: "https://referstudy.com/" },
      ],
    },
    {
      title: "Housing Society Management",
      kicker: "System",
      description: "A web application for managing housing society operations.",
      points: ["User authentication", "Resident management", "Maintenance workflows", "REST API integration", "Role-based access control"],
      tech: ["Java", "Spring Boot", "HTML", "CSS", "JavaScript", "Azure"],
      links: [],
    },
  ],
  qa: [
    {
      title: "Overseas Student Web Portal",
      kicker: "End-to-end Testing",
      description: "Testing for a portal handling student registration, document verification, applications and status tracking.",
      points: [
        "End-to-end testing against business workflows",
        "API testing in Postman: endpoints, codes, payloads",
        "Functional, regression, smoke and sanity cycles per release",
        "Defect tracking through the full Bug Life Cycle",
      ],
      tech: ["Manual Testing", "API Testing", "Postman", "REST API", "SQL", "Regression"],
      links: [],
    },
    {
      title: "Web Application Manual Testing",
      kicker: "Quality Project",
      description: "A testing project focused on validating web application functionality and quality.",
      points: ["Functional & regression testing", "Smoke & sanity testing", "UI validation", "Cross-browser testing", "Defect retesting"],
      tech: ["Manual Testing", "Test Case Design", "Functional Testing", "Regression Testing"],
      links: [],
    },
  ],
};

export const certifications = [
  { name: "Microsoft Certified: Azure Fundamentals (AZ-900)", issuer: "Microsoft", href: "" },
  { name: "Java Programming", issuer: "Udemy", href: "" },
  { name: "AICTE Virtual Internship – TechSaksham", issuer: "AICTE · Microsoft & SAP", href: "" },
];
