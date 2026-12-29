import { featuresContent } from "../../data/landing.data";
import { SectionHeading } from "../shared/SectionHeading";
import { FeatureCard } from "./FeatureCard";

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-20 border-y border-border bg-surface"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <SectionHeading {...featuresContent.intro} align="center" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuresContent.items.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
