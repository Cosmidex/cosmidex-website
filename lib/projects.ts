/**
 * PLACEHOLDER PROJECTS
 * These are fictional concept projects used to demonstrate the portfolio
 * layout. Replace them with real case studies before launch.
 */
export type ProjectVisual = "halcyon" | "meridian" | "lumen" | "atlas";

export type Project = {
  slug: string;
  name: string;
  industry: string;
  year: string;
  summary: string;
  services: string[];
  visual: ProjectVisual;
  accent: string;
  challenge: string;
  approach: string[];
  deliverables: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "halcyon",
    name: "Halcyon",
    industry: "Fintech",
    year: "Concept",
    summary:
      "A real-time treasury platform that gives finance teams a single, live view of cash across banks, currencies and entities.",
    services: ["Software Engineering", "Web Development", "UI/UX Engineering"],
    visual: "halcyon",
    accent: "#7657F6",
    challenge:
      "Mid-market finance teams reconcile cash positions across dozens of bank portals and spreadsheets. Data is stale by the time it reaches a decision, and every new entity multiplies the manual work.",
    approach: [
      "Unified bank connectivity behind a single ledger model with idempotent ingestion and full audit history.",
      "A streaming forecast engine that recalculates positions as transactions land, not at month end.",
      "A dense, keyboard-first interface designed for analysts who live in the product all day.",
    ],
    deliverables: ["Product strategy", "Ledger & ingestion services", "Web application", "Design system"],
    stack: ["TypeScript", "Go", "PostgreSQL", "Kafka", "Next.js"],
  },
  {
    slug: "meridian",
    name: "Meridian",
    industry: "Logistics",
    year: "Concept",
    summary:
      "Route intelligence for regional freight networks — predicting delays before they cascade and re-planning fleets automatically.",
    services: ["AI & Automation", "Software Engineering", "Mobile Applications"],
    visual: "meridian",
    accent: "#A5B4FC",
    challenge:
      "Dispatchers re-plan hundreds of routes by hand whenever weather, traffic or a missed pickup disrupts the network, and drivers learn about changes too late.",
    approach: [
      "A prediction layer trained on historical telemetry to flag at-risk deliveries hours in advance.",
      "Constraint-based re-planning that proposes fleet changes a dispatcher can accept in one action.",
      "A driver app with offline-first sync so route updates arrive even on rural networks.",
    ],
    deliverables: ["ML forecasting pipeline", "Optimisation service", "Dispatcher console", "Driver mobile app"],
    stack: ["Python", "Rust", "React Native", "PostGIS", "AWS"],
  },
  {
    slug: "lumen",
    name: "Lumen",
    industry: "Digital Health",
    year: "Concept",
    summary:
      "A calm, clinically-minded companion app that turns wearable data into daily guidance for people managing chronic conditions.",
    services: ["Mobile Applications", "UI/UX Engineering", "AI & Automation"],
    visual: "lumen",
    accent: "#9B8CFF",
    challenge:
      "Patients collect more health data than ever, but raw numbers create anxiety rather than action. Care teams need signals, not dashboards.",
    approach: [
      "An interaction model built around one clear daily focus instead of a wall of metrics.",
      "On-device processing for sensitive readings, with explicit consent for anything shared with clinicians.",
      "A summarisation layer that turns weeks of readings into a short, reviewable brief for care teams.",
    ],
    deliverables: ["Service design", "iOS & Android apps", "Clinician portal", "Privacy architecture"],
    stack: ["Swift", "Kotlin", "TypeScript", "FHIR", "GCP"],
  },
  {
    slug: "atlas",
    name: "Atlas",
    industry: "Enterprise AI",
    year: "Concept",
    summary:
      "A knowledge engine that lets large organisations ask questions across every document, ticket and system they own — with sources.",
    services: ["AI & Automation", "SaaS & Digital Products", "Web Development"],
    visual: "atlas",
    accent: "#C4B5FD",
    challenge:
      "Institutional knowledge is scattered across wikis, drives and ticketing systems. Search returns documents, not answers, and answers without sources aren't trusted.",
    approach: [
      "Permission-aware retrieval that only ever surfaces what the asking user is allowed to see.",
      "Grounded answers with inline citations and a confidence model tuned against real support questions.",
      "A multi-tenant SaaS foundation with usage-based billing and admin analytics.",
    ],
    deliverables: ["Retrieval architecture", "Evaluation harness", "SaaS platform", "Admin analytics"],
    stack: ["Python", "TypeScript", "pgvector", "Kubernetes", "Next.js"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
