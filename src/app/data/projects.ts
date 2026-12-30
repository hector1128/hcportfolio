import trackrImage from "../../../public/projects/trackr.png";
import firststepImage from "../../../public/projects/first-step.png";
import forgeImage from "../../../public/projects/forge.png";
import signImage from "../../../public/projects/sign.png";
import investedImage from "../../../public/projects/invested.png";
import move1Image from "../../../public/projects/move1.png";
import insureImage from "../../../public/projects/insure.png";
import type { Project } from "../components/proj-island";

export const PROJECTS: Project[] = [
   {
    id: "sign",
    title: "Sign",
    blurb:
      "Built an English-to-ASL prototype with React, TypeScript, FastAPI, and Gemini. A Three.js avatar turns speech transcripts into signing sequences, using fingerspelling for unsupported terms and motion planning to smooth hand and facial movements. Camera-based MediaPipe exercises track 21 landmarks per hand and give real-time feedback on finger positioning.",
    hero: signImage,
    tags: ["ASL", "React", "TypeScript", "Three.js", "MediaPipe", "Gemini"],
    stack: ["React", "TypeScript", "Three.js", "FastAPI", "MediaPipe", "Gemini"],
    year: "2026",
  },
  {
    id: "trackr",
    title: "Trackr",
    blurb:
      "Real-time fleet-tracking platform for CarMax's logistics team. Featured live-ops dashboard with an interactive map, filterable alerts, and per-truck detail views for 150+ trucks.",
    hero: trackrImage,
    tags: ["3rd place", "Azure Event Hub", "Azure Functions", "Azure Cosmos DB", "React.js", "Azure Maps"],
    stack: ["3rd place", "Azure Event Hub", "Azure Functions", "Azure Cosmos DB", "React.js", "Azure Maps"],
    year: "2026",
  },
  {
    id: "firststep",
    title: "FirstStep",
    blurb:
      "Automated internship and job scraping platform that routes targeted internship and new grad listings to students at UCF. An async Apify pipeline pulls 150+ live roles daily into Postgres, with real-time client filtering and email digests sent on a cron schedule.",
    hero: firststepImage,
    tags: ["250+ users", "Community", "API", "System Design", "Next.js", "TypeScript", "Supabase", "PostgreSQL", "Apify", "Resend", "Vercel Crons", "Tailwind"],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Apify", "Resend", "Vercel Crons", "Tailwind"],
    links: {
      repo: "https://github.com/hector1128/firststep",
    },
    year: "2026",
  },
  {
    id: "forge",
    title: "Forge",
    blurb:
      "Infrastructure monorepo for my club. My main contributions are to two. Blade, a monolith-repo used for handling memberships, internal tools, and hackathons. The second is Knight Hacks VIII hackathon site, a UI/UX-focused site.",
    hero: forgeImage,
    tags: ["Leadership", "Community", "Open-Source", "Next.js", "Docker", "Zod", "APIs"],
    stack: ["Next.js", "TypeScript", "Tailwind", "NextAuth", "Docker", "APIs"],
    year: "2025–2026",
  },

  {
    id: "invested",
    title: "InvestEd",
    blurb:
      "AI-powered FinTech web app that simplifies investing for beginners. Features personalized investment recommendations, portfolio tracking, and educational resources to empower users in their financial journey.",
    hero: investedImage,
    tags: ["KnightHacks 2025", "AI", "FinTech", "S&P/ETF/crypto", "3rd place", "Next.js", "TypeScript", "Gemini API", "Zustand", "shadcn", "Tailwind"],
    stack: ["Next.js", "TypeScript", "Gemini API", "Zustand", "shadcn", "Tailwind"],
    links: {
      
      repo: "https://github.com/hector1128/invested",
      
    },
    year: "2025",
  },
  {
    id: "move",
    title: "MOVE",
    blurb:
      "On-device computer-vision dodge game built for people who work at home. Uses pose tracking to get remote workers moving; tuned with EMA/hysteresis to reduce false hits and ramps difficulty progressively.",
    hero: move1Image,
    tags: ["ShellHacks 2025", "On-device CV", "Pose tracking", "EMA/Hysteresis", "WebGPU", "Next.js", "TypeScript", "MediaPipe Pose", "TensorFlow", "WebGPU/WebGL", "HTML Canvas 2D", "Tailwind"],
    stack: ["Next.js", "TypeScript", "MediaPipe Pose", "TensorFlow", "WebGPU/WebGL", "HTML Canvas 2D", "Tailwind"],
    links: {
      
      repo: "https://github.com/hector1128/move",
      
    },
    year: "2025",
  },
  {
    id: "insurefair",
    title: "InsureFair",
    blurb:
      "Web app that helps users pick optimal insurance plans. Learned fundamentals of web development + fun first hackathon :0",
    hero: insureImage,
    tags: ["ShellHacks 2024", "Fundamentals", "React", "JavaScript", "CSS", "HTML"],
    stack: ["React", "JavaScript", "CSS", "HTML"],
    links: {
       repo: "https://github.com/hector1128/insurefair" 
    },
    year: "2024",
  }
  
];
