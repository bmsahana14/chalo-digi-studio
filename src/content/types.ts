/**
 * Content model for the site. The same shapes map one-to-one onto CMS
 * collections or database tables (see README.md, "Moving content to a CMS").
 */

export interface Service {
  slug: string;
  title: string;
  /** One line shown on cards. */
  summary: string;
  /** Longer description shown on the Services page. */
  description: string;
  deliverables: string[];
}

export interface Project {
  slug: string;
  title: string;
  /** Always true until real client work replaces the demo concepts. */
  isDemo: boolean;
  category: string;
  /** Short sector label, e.g. "Wellness". */
  sector: string;
  services: string[];
  summary: string;
  brief: string;
  approach: { title: string; body: string }[];
  deliverables: string[];
  cover: string;
  coverAlt: string;
}

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string };

export interface Article {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readMinutes: number;
  body: ArticleBlock[];
}

export interface ProcessStep {
  title: string;
  summary: string;
  outputs: string[];
}

export interface Capability {
  title: string;
  summary: string;
  points: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /** Only verified testimonials are shown as real endorsements. */
  verified: boolean;
}
