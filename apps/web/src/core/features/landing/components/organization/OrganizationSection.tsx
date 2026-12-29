import { organizationContent } from "../../data/landing.data";
import { SectionHeading } from "../shared/SectionHeading";
import { OrganizationStepCard } from "./OrganizationStepCard";

export function OrganizationSection() {
  return (
    <section
      id="organization"
      className="scroll-mt-20 border-y border-border bg-surface"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <SectionHeading {...organizationContent.intro} align="center" />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {organizationContent.steps.map((step, index) => (
            <OrganizationStepCard key={step.title} step={index + 1} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}
