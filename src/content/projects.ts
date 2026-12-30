import haloCover from "@/assets/project-halo.webp";
import kilnCover from "@/assets/project-kiln.webp";
import lumenCover from "@/assets/project-lumen.webp";
import orbitCover from "@/assets/project-orbit.webp";
import pulseCover from "@/assets/project-pulse.webp";
import verdeCover from "@/assets/project-verde.webp";

import type { Project } from "./types";

/**
 * DEMO CONTENT. These are illustrative concept projects created to show how
 * case studies will look. They are not real clients and contain no results.
 * Replace them with real work and set `isDemo: false`.
 */
export const projects: Project[] = [
  {
    slug: "lumen",
    title: "Lumen",
    isDemo: true,
    category: "Branding & Identity",
    sector: "Wellness",
    services: ["Branding & Identity", "Creative Design", "Content Creation"],
    summary: "A calm, luminous identity concept for an imagined wellness brand.",
    brief:
      "How would a modern wellness brand stand apart in a category full of pastel sameness? This concept explores an identity built on light, softness and quiet confidence.",
    approach: [
      { title: "Positioning", body: "We framed the brand around one idea, small rituals that add up, and let it guide naming, tone and visuals." },
      { title: "Identity system", body: "A soft, glowing visual language with translucent forms, a restrained palette and a wordmark designed to feel like a deep breath." },
      { title: "Rollout", body: "Packaging, social templates and launch content designed as one system, so every touchpoint feels related." },
    ],
    deliverables: ["Brand positioning", "Visual identity", "Packaging direction", "Social launch kit"],
    cover: lumenCover,
    coverAlt: "Soft translucent glass pebbles and a glowing lavender sphere floating against deep purple",
  },
  {
    slug: "orbit",
    title: "Orbit",
    isDemo: true,
    category: "Social Media Marketing",
    sector: "Music & Events",
    services: ["Social Media Marketing", "Content Creation", "Creative Design"],
    summary: "A social-first campaign concept for an imagined music festival.",
    brief:
      "A festival lives for a weekend, but the conversation can run all year. This concept maps a social campaign that builds anticipation in phases, from first whisper to final encore.",
    approach: [
      { title: "Campaign idea", body: "Everything revolves around the music. A simple orbit motif ties line-up reveals, countdowns and artist content together." },
      { title: "Content engine", body: "A phased calendar of short-form video, reveals and community prompts, designed to be remixed by fans." },
      { title: "Community", body: "Playbooks for replies, reposts and live coverage so the brand voice stays consistent when things move fast." },
    ],
    deliverables: ["Campaign concept", "Content calendar", "Motion templates", "Community playbook"],
    cover: orbitCover,
    coverAlt: "Glowing violet rings and light trails orbiting a dark reflective sphere",
  },
  {
    slug: "kiln",
    title: "Kiln",
    isDemo: true,
    category: "Website Design & Development",
    sector: "Craft & Retail",
    services: ["Website Design & Development", "SEO", "Branding & Identity"],
    summary: "An editorial e-commerce website concept for an imagined ceramics studio.",
    brief:
      "Handmade objects deserve more than a product grid. This concept imagines an online home that feels like walking into the studio, while keeping the path to purchase short.",
    approach: [
      { title: "Experience", body: "Gallery-like pages with generous space, tactile detail and stories behind each collection." },
      { title: "Structure", body: "Clear navigation, fast-loading pages and search-friendly product and collection structure." },
      { title: "Build", body: "A responsive, accessible build with content editing made simple for a small team." },
    ],
    deliverables: ["UX and UI design", "Responsive build", "SEO foundations", "Content guidelines"],
    cover: kilnCover,
    coverAlt: "Minimal matte clay vessels and arches arranged on a plinth in lavender light",
  },
  {
    slug: "pulse",
    title: "Pulse",
    isDemo: true,
    category: "Performance Marketing",
    sector: "Fitness & Apps",
    services: ["Performance Marketing", "Creative Design", "Digital Marketing Strategy"],
    summary: "A paid acquisition concept for an imagined fitness app.",
    brief:
      "Growth for an app depends on more than budget. This concept shows how we would structure paid campaigns, creative testing and measurement around one clear goal: quality sign-ups.",
    approach: [
      { title: "Funnel design", body: "Campaigns organised by intent, from first awareness to trial, with messaging matched to each stage." },
      { title: "Creative testing", body: "A rolling test plan of hooks, formats and offers so decisions come from evidence." },
      { title: "Measurement", body: "A simple reporting view focused on the few numbers that matter to the business." },
    ],
    deliverables: ["Campaign architecture", "Ad creative system", "Testing roadmap", "Reporting dashboard"],
    cover: pulseCover,
    coverAlt: "A ribbon of liquid metal forming an energetic violet wave",
  },
  {
    slug: "verde",
    title: "Verde",
    isDemo: true,
    category: "SEO",
    sector: "Sustainable Living",
    services: ["SEO", "Content Creation", "Digital Consulting"],
    summary: "A search and content concept for an imagined sustainable-living marketplace.",
    brief:
      "People search for better ways to live every day. This concept outlines how a marketplace could become the helpful answer, with content built around real questions.",
    approach: [
      { title: "Search landscape", body: "Mapping what people ask, and why, into topics the brand can credibly own." },
      { title: "Content hub", body: "Guides and collections organised around intent, linked together so readers and search engines can find their way." },
      { title: "Technical health", body: "Site structure, speed and markup tuned so good content gets the visibility it deserves." },
    ],
    deliverables: ["Keyword and intent map", "Content hub plan", "Technical SEO audit", "Editorial guidelines"],
    cover: verdeCover,
    coverAlt: "Delicate glass leaves and seed pods growing from violet crystal terrain",
  },
  {
    slug: "halo",
    title: "Halo",
    isDemo: true,
    category: "Content Creation",
    sector: "Consumer Tech",
    services: ["Content Creation", "Creative Design", "Social Media Marketing"],
    summary: "A launch content concept for an imagined audio wearables brand.",
    brief:
      "A product launch is a story told in many small pieces. This concept shows a content system where film, stills and copy all carry the same idea: sound you can feel.",
    approach: [
      { title: "Story", body: "One launch narrative, broken into chapters for teaser, reveal and everyday use." },
      { title: "Visual world", body: "A distinctive look built on rings, ripples and particles, flexible enough for film, stills and social." },
      { title: "Toolkit", body: "Edits, captions and templates sized for every channel, so the launch feels consistent everywhere." },
    ],
    deliverables: ["Launch narrative", "Film and stills direction", "Social edits", "Copy toolkit"],
    cover: haloCover,
    coverAlt: "A metallic ring surrounded by rippling particles of violet light",
  },
];

export const projectCategories = Array.from(new Set(projects.map((project) => project.category)));

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
