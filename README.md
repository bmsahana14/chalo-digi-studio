# Chalo Digi Studio

Build a complete, premium, immersive creative-agency website for CHALO DIGI.

BRAND & CREATIVE DIRECTION
- Brand: CHALO DIGI, a digital marketing and creative agency.
- Creative reference: https://lusion.co/ for inspiration only. Do not copy its layouts, assets, code, or identity. Aim for a similarly bold, cinematic, experimental, high-end digital experience.
- Tagline: “CHALO DIGI — THINK STRATEGICALLY. CREATE BOLDLY. GROW DIGITALLY.”
- Overall feel: trendy, beautiful, premium, futuristic, creative, polished, distinctive, and memorable.
- Color palette: deep purple #171126, dark violet #3B1D68, royal purple #7C3AED, soft lavender #A78BFA, light lavender #E9D5FF, lavender white #F5F0FF, and white #FFFFFF. Use gradients and lighting tastefully.
- Typography: Space Grotesk, Sora, and Inter. Use strong editorial hierarchy and expressive oversized typography.

HOMEPAGE STRUCTURE
1. Navigation: CHALO DIGI wordmark, links to Work, Services, About, Insights, Contact; responsive mobile menu; sticky or intelligently animated navigation.
2. Hero: headline “WE MAKE DIGITAL FEEL DIFFERENT.” Supporting copy: “We turn bold ideas into digital experiences, creative identities, and meaningful brand connections.” Include a visually striking interactive 3D centerpiece or lightweight abstract 3D-inspired composition with purple lighting, particles, depth, and mouse response where practical. Animated headline entrance, cinematic reveal, clear CTAs (“Explore Our Work” and “Start a Project”).
3. Studio introduction: concise, confident agency positioning with strong visual storytelling.
4. Featured work: visually rich project cards, categories, hover interactions, project descriptions and case-study detail pages. Use clearly labelled illustrative/demo projects until real client projects and results are supplied. Never invent real clients, testimonials, or performance metrics.
5. Services: Digital Marketing Strategy, Social Media Marketing, SEO, Performance Marketing, Branding & Identity, Creative Design, Content Creation, Website Design & Development, Digital Consulting. Present with interactive cards, motion and clear descriptions.
6. Capabilities: explain the agency's strategic, creative and technical strengths.
7. Process: Discover, Strategise, Create, Launch, Optimise.
8. Brand statement / manifesto section with bold typography and visual transitions.
9. Testimonials: build the section structure, but use clearly labelled placeholder content or omit until verified testimonials are provided. Do not fabricate endorsements.
10. Insights: blog/article listing with categories and detail pages or a well-designed CMS-ready structure.
11. Final CTA: compelling contact invitation and project-start action.
12. Footer: navigation, contact/social placeholders, brand tagline, copyright.

VISUAL & INTERACTION DETAILS
- Build a cohesive design system with reusable components and consistent spacing.
- Use tasteful scroll-triggered reveals, staggered text, image masks/reveals, magnetic-style buttons, custom cursor only if it remains usable, hover states, page transitions, and smooth scrolling.
- Use GSAP/ScrollTrigger, Motion, Three.js / React Three Fiber / Drei, and Lenis only where supported and beneficial. Avoid excessive animation, layout shifts, or heavy effects.
- If full 3D is too heavy or unsupported, create a beautiful performant CSS/WebGL-inspired visual alternative that preserves the intended premium feel.
- Strong responsive layouts for desktop, tablet and mobile. Touch interactions must work.
- Respect prefers-reduced-motion and provide static/fallback visuals.
- Use polished loading, empty, validation, success and error states.

TECHNICAL & FUNCTIONAL REQUIREMENTS
- Use the best supported modern TypeScript/React stack in Lovable. Prefer Next.js if supported; otherwise use the supported React/Vite architecture and explain the adaptation. Tailwind CSS and reusable typed components are preferred.
- Create functional navigation and routes for Work, Services, About, Insights, Contact, and project/article detail pages where appropriate.
- Contact form with name, email, company (optional), service interest, budget (optional), and project message; validate inputs and show clear success/error states.
- Prepare lead storage using Supabase if available. Do not pretend it is connected unless credentials and configuration are provided. If credentials are missing, build the integration-ready structure and explain exactly what needs connecting.
- Include email notification integration as a clearly documented setup point; do not invent API keys or credentials.
- Add a working WhatsApp contact link using a clearly marked configurable placeholder until the actual number is supplied.
- Provide CMS-ready content structure for portfolio and insights. Use Supabase or Sanity only if supported and configured; otherwise use clean local data with clear migration instructions.
- Add SEO metadata, semantic HTML, accessible labels, descriptive image alt text, social sharing metadata, sitemap/robots setup where supported, and analytics integration as a documented configuration point.
- Keep secrets out of source code. Do not request or expose secrets in chat; use secure project settings/editor configuration.
- Include a README with local setup, environment variables, integrations, and deployment instructions.

QUALITY TARGETS
- Aim for Lighthouse 90+ across performance, accessibility, best practices and SEO, where feasible.
- Aim for LCP under 2.5s, INP under 200ms, CLS under 0.1.
- Optimise images, lazy-load noncritical media, minimise bundle size and avoid unnecessary dependencies.
- Ensure keyboard accessibility, visible focus states, contrast, responsive behavior, and reduced-motion support.
- Use clean architecture, reusable components, maintainable code and TypeScript types.

DELIVERY
Build the complete website, not just a static mockup. Start with the full visual system and homepage, then implement the remaining pages and interactions. Use high-quality visual assets or tasteful generated/abstract visuals, not generic template filler. Keep all content easy to replace with real agency information. At completion, report what is implemented, what needs credentials or real business details, and how to run/deploy it.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/be338c8d-32dc-4a1f-910a-54e3954925df).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
