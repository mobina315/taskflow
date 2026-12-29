import { Text } from "@taskflow/ui";
import { aboutContent } from "../../data/landing.data";
import { CtaLinks } from "../shared/CtaLinks";
import { SectionHeading } from "../shared/SectionHeading";
import { AboutHighlightCard } from "./AboutHighlightCard";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
        <div className="grid gap-5">
          <SectionHeading {...aboutContent.intro} />
          <Text as="p" size="md" tone="muted" className="leading-8">
            {aboutContent.secondaryParagraph}
          </Text>
          <CtaLinks
            primary={aboutContent.primaryAction}
            secondary={aboutContent.secondaryAction}
          />
        </div>
        <div className="grid gap-4">
          {aboutContent.highlights.map((highlight) => (
            <AboutHighlightCard key={highlight.title} {...highlight} />
          ))}
        </div>
      </div>
    </section>
  );
}
