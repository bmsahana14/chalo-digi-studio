/**
 * Single place for business details. Everything marked PLACEHOLDER must be
 * replaced with CHALO DIGI's real details before launch.
 *
 * Public values can also be supplied as VITE_* environment variables
 * (see README.md). Never put secrets here.
 */

const env = import.meta.env;

function publicEnv(key: string): string | undefined {
  const value: unknown = env[key];
  return typeof value === "string" && value.trim() !== "" ? value.trim() : undefined;
}

// PLACEHOLDER: international format, digits only, no "+" (e.g. 919876543210).
const PLACEHOLDER_WHATSAPP_NUMBER = "910000000000";
// PLACEHOLDER: replace with the agency's real inbox.
const PLACEHOLDER_EMAIL = "hello@example.com";

const whatsappNumber = publicEnv("VITE_WHATSAPP_NUMBER") ?? PLACEHOLDER_WHATSAPP_NUMBER;
const email = publicEnv("VITE_CONTACT_EMAIL") ?? PLACEHOLDER_EMAIL;

export const site = {
  name: "CHALO DIGI",
  descriptor: "Digital marketing & creative agency",
  tagline: "Think strategically. Create boldly. Grow digitally.",
  taglineParts: ["Think strategically.", "Create boldly.", "Grow digitally."],
  description:
    "CHALO DIGI is a digital marketing and creative agency turning bold ideas into digital experiences, creative identities and meaningful brand connections.",
  contact: {
    email,
    emailIsPlaceholder: email === PLACEHOLDER_EMAIL,
    whatsappNumber,
    whatsappIsPlaceholder: whatsappNumber === PLACEHOLDER_WHATSAPP_NUMBER,
    whatsappMessage: "Hi CHALO DIGI, I'd like to talk about a project.",
  },
  /** PLACEHOLDER: add real profile URLs. Entries without a URL render as "coming soon". */
  socials: [
    { label: "Instagram", url: publicEnv("VITE_SOCIAL_INSTAGRAM") },
    { label: "LinkedIn", url: publicEnv("VITE_SOCIAL_LINKEDIN") },
    { label: "Facebook", url: publicEnv("VITE_SOCIAL_FACEBOOK") },
    { label: "YouTube", url: publicEnv("VITE_SOCIAL_YOUTUBE") },
  ],
  /** Optional Google Analytics 4 measurement ID (G-XXXXXXX). Analytics stays off when unset. */
  analyticsId: publicEnv("VITE_GA_MEASUREMENT_ID"),
} as const;

export const navLinks = [
  { label: "Work", to: "/work" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Insights", to: "/insights" },
  { label: "Contact", to: "/contact" },
] as const;

export function whatsappUrl(message: string = site.contact.whatsappMessage): string {
  return `https://wa.me/${encodeURIComponent(site.contact.whatsappNumber)}?text=${encodeURIComponent(message)}`;
}
