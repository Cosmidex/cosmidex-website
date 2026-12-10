export type ServiceGlyph =
  | "software"
  | "web"
  | "mobile"
  | "ai"
  | "saas"
  | "uiux";

export type Service = {
  id: ServiceGlyph;
  index: string;
  title: string;
  summary: string;
  points: string[];
};

export const services: Service[] = [
  {
    id: "software",
    index: "01",
    title: "Software Engineering",
    summary:
      "Robust systems, APIs and platforms designed for correctness first — and engineered to keep performing as load, data and teams grow.",
    points: ["Distributed systems", "API & platform design", "Cloud infrastructure"],
  },
  {
    id: "web",
    index: "02",
    title: "Web Development",
    summary:
      "Fast, accessible web applications and marketing platforms built on modern frameworks, measured in milliseconds.",
    points: ["Next.js & React", "Headless CMS", "Core Web Vitals"],
  },
  {
    id: "mobile",
    index: "03",
    title: "Mobile Applications",
    summary:
      "Native-quality iOS and Android apps with offline resilience, smooth motion and release pipelines that ship weekly.",
    points: ["iOS & Android", "React Native", "Offline-first sync"],
  },
  {
    id: "ai",
    index: "04",
    title: "AI & Automation",
    summary:
      "Language models, retrieval and agents wired into real workflows — evaluated, observable and safe to run in production.",
    points: ["LLM integration", "Retrieval & agents", "Workflow automation"],
  },
  {
    id: "saas",
    index: "05",
    title: "SaaS & Digital Products",
    summary:
      "From zero to subscription: multi-tenant architecture, billing, analytics and the product thinking to find fit.",
    points: ["MVP to scale", "Multi-tenant", "Billing & analytics"],
  },
  {
    id: "uiux",
    index: "06",
    title: "UI/UX Engineering",
    summary:
      "Interfaces where design and code are the same discipline — design systems, interaction and motion, shipped pixel-true.",
    points: ["Design systems", "Interaction & motion", "Accessibility"],
  },
];
