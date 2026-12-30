import type { Capability, ProcessStep, Testimonial } from "./types";

export const capabilities: Capability[] = [
  {
    title: "Strategic",
    summary: "We start with why. Every recommendation traces back to your audience, your market and a goal you can measure.",
    points: ["Audience and market research", "Positioning and messaging", "Channel and funnel planning", "Measurement frameworks"],
  },
  {
    title: "Creative",
    summary: "Ideas with nerve, crafted with care. We design identities, campaigns and content that people notice and remember.",
    points: ["Brand identity systems", "Campaign art direction", "Content and copywriting", "Motion and visual design"],
  },
  {
    title: "Technical",
    summary: "Built properly, from the first line. Fast websites, sound tracking and search foundations that keep working after launch.",
    points: ["Website design and development", "Technical SEO", "Analytics and tracking setup", "Performance and accessibility"],
  },
];

export const processSteps: ProcessStep[] = [
  {
    title: "Discover",
    summary: "We listen first. Workshops, audits and research to understand your brand, audience and ambitions.",
    outputs: ["Kick-off workshop", "Audit and research", "Shared goals"],
  },
  {
    title: "Strategise",
    summary: "We turn what we learn into a focused plan: positioning, channels, messaging and how success is measured.",
    outputs: ["Strategy document", "Channel plan", "Success measures"],
  },
  {
    title: "Create",
    summary: "Ideas take shape. Identity, content, campaigns and websites are designed, written and built together.",
    outputs: ["Creative concepts", "Design and content", "Build and review"],
  },
  {
    title: "Launch",
    summary: "We ship with care: checked, tested and tracked, with your team ready for what comes next.",
    outputs: ["Quality checks", "Go-live plan", "Tracking in place"],
  },
  {
    title: "Optimise",
    summary: "Launch is the starting line. We learn from real data and keep refining what works.",
    outputs: ["Regular reporting", "Testing and learning", "Ongoing improvements"],
  },
];

export const values = [
  {
    title: "Strategy before style",
    body: "Beautiful work that misses the point is still a miss. We earn every creative decision with a reason.",
  },
  {
    title: "Bold by default",
    body: "Safe work gets ignored. We push ideas until they feel distinctly, unmistakably yours.",
  },
  {
    title: "Honest numbers",
    body: "We report what the data says, not what flatters. Clear measures, plain language, no vanity metrics.",
  },
  {
    title: "Partners, not vendors",
    body: "We work alongside your team, share what we know and stay accountable for the outcome.",
  },
];

/**
 * PLACEHOLDER testimonials. Replace with verified client quotes and set
 * `verified: true`. Unverified entries are always rendered as labelled
 * placeholders and never as real endorsements.
 */
export const testimonials: Testimonial[] = [
  { quote: "A verified client quote will appear here once supplied.", name: "Client name", role: "Role, Company", verified: false },
  { quote: "A verified client quote will appear here once supplied.", name: "Client name", role: "Role, Company", verified: false },
  { quote: "A verified client quote will appear here once supplied.", name: "Client name", role: "Role, Company", verified: false },
];
