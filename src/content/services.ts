import type { Service } from "./types";

export const services: Service[] = [
  {
    slug: "digital-marketing-strategy",
    title: "Digital Marketing Strategy",
    summary: "A clear plan for where to play, what to say and how to measure it.",
    description:
      "We map your audience, market and goals into one joined-up plan, so every channel, campaign and piece of content pulls in the same direction.",
    deliverables: ["Audience and market research", "Channel and funnel planning", "Messaging framework", "Measurement plan"],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    summary: "Social presence with a point of view, built for conversation.",
    description:
      "From content calendars to community management, we shape a social voice people recognise and want to hear from, on the platforms that matter to your audience.",
    deliverables: ["Platform strategy", "Content calendars", "Community management", "Campaign concepts"],
  },
  {
    slug: "seo",
    title: "SEO",
    summary: "Be found by the people already looking for what you do.",
    description:
      "Technical foundations, search-led content and on-page structure that help the right people discover you, and help search engines understand you.",
    deliverables: ["Technical SEO audits", "Keyword and intent mapping", "On-page optimisation", "Content planning"],
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    summary: "Paid campaigns designed, tested and tuned around real outcomes.",
    description:
      "We plan, build and refine paid campaigns across search and social, with creative and targeting that are tested, measured and improved continuously.",
    deliverables: ["Paid search and social", "Creative testing", "Landing page guidance", "Reporting dashboards"],
  },
  {
    slug: "branding-identity",
    title: "Branding & Identity",
    summary: "Identities with character, from the first idea to the full system.",
    description:
      "Positioning, naming, visual identity and guidelines that give your brand a distinct voice and a consistent look everywhere it appears.",
    deliverables: ["Brand positioning", "Logo and visual identity", "Tone of voice", "Brand guidelines"],
  },
  {
    slug: "creative-design",
    title: "Creative Design",
    summary: "Design that stops the scroll and holds its craft up close.",
    description:
      "Campaign visuals, social creative, motion and marketing collateral, designed as a system so every piece feels unmistakably yours.",
    deliverables: ["Campaign art direction", "Social and ad creative", "Motion graphics", "Marketing collateral"],
  },
  {
    slug: "content-creation",
    title: "Content Creation",
    summary: "Stories, copy and visuals made for how people actually watch and read.",
    description:
      "We write, shoot and edit content with a purpose, shaped for each platform and tied back to what your brand stands for.",
    deliverables: ["Copywriting", "Short-form video", "Photography direction", "Editorial content"],
  },
  {
    slug: "website-design-development",
    title: "Website Design & Development",
    summary: "Fast, expressive websites that turn attention into action.",
    description:
      "Design and build of websites that load quickly, read clearly and feel alive, with accessibility, SEO and easy content editing built in.",
    deliverables: ["UX and UI design", "Responsive development", "CMS setup", "Performance and accessibility"],
  },
  {
    slug: "digital-consulting",
    title: "Digital Consulting",
    summary: "Straight-talking guidance for your next digital move.",
    description:
      "Audits, workshops and ongoing advisory to help your team make confident decisions about channels, tools, content and growth.",
    deliverables: ["Digital audits", "Team workshops", "Roadmaps", "Ongoing advisory"],
  },
];

export const serviceTitles = services.map((service) => service.title);
