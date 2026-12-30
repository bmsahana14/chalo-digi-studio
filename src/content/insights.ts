import type { Article } from "./types";

/**
 * Starter articles written as general guidance. Edit, replace or move them to
 * a CMS (see README.md). No client names, results or statistics are quoted.
 */
export const articles: Article[] = [
  {
    slug: "strategy-before-channels",
    title: "Strategy before channels: where digital plans should start",
    category: "Strategy",
    excerpt: "Choosing platforms first is the most common way a marketing plan goes sideways. Here is a better order of questions.",
    readMinutes: 4,
    body: [
      { type: "paragraph", text: "It is tempting to begin a marketing plan with a list of channels. Instagram, search ads, a newsletter, perhaps a podcast. The list feels productive, but it answers the last question first." },
      { type: "heading", text: "Start with who, then why" },
      { type: "paragraph", text: "A useful strategy starts with a specific audience and a clear reason for them to care. Who are you trying to reach? What do they already believe? What would have to change for them to choose you?" },
      { type: "list", items: ["Define one primary audience before adding more.", "Write down the single action you want them to take.", "Agree how you will know it is working."] },
      { type: "heading", text: "Let channels follow the plan" },
      { type: "paragraph", text: "Once the audience and goal are clear, channels almost choose themselves. You go where those people already spend attention, with a message shaped for that place." },
      { type: "quote", text: "A channel is a tactic. A strategy is the reason the tactic exists." },
      { type: "paragraph", text: "The result is a shorter, sharper plan, one your whole team can explain in a sentence." },
    ],
  },
  {
    slug: "what-makes-a-brand-memorable",
    title: "What actually makes a brand memorable",
    category: "Branding",
    excerpt: "Memorable brands are rarely the loudest. They are the most consistent, and the most willing to be specific.",
    readMinutes: 5,
    body: [
      { type: "paragraph", text: "A logo is not a brand. A brand is what people remember when you are not in the room, and memory is built by repetition and distinctiveness." },
      { type: "heading", text: "Be specific" },
      { type: "paragraph", text: "Brands that try to appeal to everyone end up describing no one. The more precisely you can say who you are for, the easier you are to recognise." },
      { type: "heading", text: "Build a system, not a set of assets" },
      { type: "list", items: ["A small number of distinctive elements, used everywhere.", "A tone of voice that sounds like a person.", "Rules that are simple enough to follow under pressure."] },
      { type: "paragraph", text: "Consistency can feel repetitive from the inside. From the outside, it is exactly what makes a brand familiar." },
    ],
  },
  {
    slug: "seo-is-a-design-problem",
    title: "SEO is a design problem too",
    category: "SEO",
    excerpt: "Search visibility is shaped by structure, speed and clarity as much as by keywords.",
    readMinutes: 4,
    body: [
      { type: "paragraph", text: "Search engines reward pages that are useful, fast and easy to understand. Those are design and engineering qualities as much as they are content ones." },
      { type: "heading", text: "Structure is meaning" },
      { type: "paragraph", text: "Clear headings, descriptive links and a sensible page hierarchy help people scan, and help search engines understand what a page is about." },
      { type: "heading", text: "Speed is part of the experience" },
      { type: "list", items: ["Optimise and lazy-load images.", "Avoid layout shifts while pages load.", "Ship only the scripts a page needs."] },
      { type: "paragraph", text: "When design, development and content work together from the start, good SEO stops being a retrofit and becomes a by-product of a well-made site." },
    ],
  },
  {
    slug: "social-content-with-a-point-of-view",
    title: "Social content needs a point of view",
    category: "Social Media",
    excerpt: "Posting more is not a strategy. Deciding what you stand for, and saying it well, is.",
    readMinutes: 3,
    body: [
      { type: "paragraph", text: "Feeds are full of brands saying broadly the same things in broadly the same way. The accounts people follow by choice tend to have something in common: a recognisable point of view." },
      { type: "heading", text: "Choose your themes" },
      { type: "paragraph", text: "Pick three or four themes you can talk about with authority and return to them often. Themes create familiarity, and they make planning far easier." },
      { type: "heading", text: "Design for the format" },
      { type: "list", items: ["Lead with the most interesting moment.", "Write captions the way you would speak.", "Make each post make sense with the sound off."] },
      { type: "paragraph", text: "A clear voice, repeated consistently, will do more for a brand than any single viral moment." },
    ],
  },
  {
    slug: "launch-is-the-starting-line",
    title: "Launch is the starting line",
    category: "Performance",
    excerpt: "The most valuable work on a campaign or website often happens after it goes live.",
    readMinutes: 3,
    body: [
      { type: "paragraph", text: "Launch day feels like the finish, but it is the first moment you have real evidence. Until then, every decision is an informed guess." },
      { type: "heading", text: "Decide what to watch" },
      { type: "paragraph", text: "Before going live, agree on a small set of measures tied to your goal. Too many numbers hide the ones that matter." },
      { type: "heading", text: "Test one thing at a time" },
      { type: "list", items: ["Change a headline, an image or an offer, not all three.", "Give each test enough time to be meaningful.", "Write down what you learned, even when nothing changes."] },
      { type: "paragraph", text: "Small, steady improvements compound. That is why optimisation is the fifth step of our process, not an optional extra." },
    ],
  },
];

export const articleCategories = Array.from(new Set(articles.map((article) => article.category)));

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
