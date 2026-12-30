import studioImage from "@/assets/studio-sculpture.webp";
import { CtaLink } from "@/components/site/CtaLink";
import { Reveal, SplitText } from "@/components/site/Reveal";
import { services } from "@/content/services";
import { processSteps } from "@/content/studio";

const facts = [
  { value: String(services.length).padStart(2, "0"), label: "Disciplines under one roof" },
  { value: String(processSteps.length).padStart(2, "0"), label: "Stages from idea to impact" },
  { value: "01", label: "Joined-up team on your brand" },
];

export function StudioIntro() {
  return (
    <section className="surface-light section-y">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal as="p" className="eyebrow">
            The studio
          </Reveal>
          <SplitText
            as="h2"
            text="Strategy with nerve. Creativity with a reason."
            className="text-display mt-6 text-balance"
          />
          <Reveal delay={150} className="mt-10 grid gap-6 md:grid-cols-2">
            <p className="text-lead">
              CHALO DIGI is a digital marketing and creative agency for brands that would rather be
              remembered than merely seen.
            </p>
            <p className="text-muted-foreground">
              We bring strategists, designers, writers and developers to the same table, so the
              thinking, the craft and the numbers all point in one direction. The result is work
              that looks distinctive, reads clearly and is built to grow.
            </p>
          </Reveal>

          <dl className="mt-14 grid grid-cols-3 gap-4 border-t pt-8">
            {facts.map((fact, index) => (
              <Reveal key={fact.label} delay={index * 100}>
                <dd className="text-gradient font-display text-5xl font-bold tracking-tighter md:text-7xl">
                  {fact.value}
                </dd>
                <dt className="mt-2 text-sm text-muted-foreground">{fact.label}</dt>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={200} className="mt-12">
            <CtaLink to="/about">About the studio</CtaLink>
          </Reveal>
        </div>

        <Reveal variant="mask" className="relative lg:col-span-5">
          <div className="relative aspect-4/5 overflow-hidden rounded-[2rem]">
            <img
              src={studioImage}
              alt="Abstract sculpture of twisting glass and brushed metal lit in violet"
              width={960}
              height={1200}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
