// This is YOUR content. Edit this array to add/remove projects.
// Each project is just a plain object (a "data model").
// The pages read from here, so you never touch the page code to update content.

export type Project = {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tags: string[];
  link?: string; // optional URL to the live project or repo
};

export const projects: Project[] = [
  {
    title: "Personal Portfolio",
    category: "Web application",
    description:
      "The website you are looking at right now, built with Next.js, React, and Tailwind CSS. Includes a Node.js API route for the contact form and sends email via Resend.",
    highlights: [
      "Built with Next.js, React, and Tailwind CSS",
      "Contact form backed by a Node.js API route and Resend",
    ],
    tags: ["Next.js", "React", "TypeScript", "Node.js"],
    link: "https://github.com/japnam89/portfolio",
  },
  {
    title: "Receipt Scanner",
    category: "Automation",
    description:
      "An automated tool for scanning and processing receipts, extracting key information for streamlined expense tracking.",
    highlights: [
      "Scans receipts and extracts key information",
      "Organizes the captured details for expense tracking",
    ],
    tags: ["OCR", "Automation", "Python"],
    link: "https://github.com/japnam89/receipt-scanner",
  },
  {
    title: "System Cleaner",
    category: "Desktop utility",
    description:
      "A utility application designed to optimize system performance by identifying and removing unnecessary files and processes.",
    highlights: [
      "Identifies unnecessary files and processes",
      "Provides cleanup functionality to help optimize system performance",
    ],
    tags: ["System Tools", "Optimization", "Desktop"],
    link: "https://github.com/japnam89/SystemCleaner",
  },
];

export const skills = [
  "Azure Architecture",
  "Cloud & Infrastructure (IaC)",
  "Node.js / TypeScript",
  "React / Next.js",
  "Kubernetes (AKS)",
  "DevOps & CI/CD",
  "Solution Design",
  "10+ Years Software Engineering",
];
