import { Card } from "@taskflow/ui";
import { progressContent } from "../../data/landing.data";
import { SectionHeading } from "../shared/SectionHeading";
import { ProjectProgressCard } from "./ProjectProgressCard";

export function ProgressSection() {
  return (
    <section id="progress" className="scroll-mt-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="grid gap-5">
          <SectionHeading {...progressContent.intro} />
          <div className="grid gap-3 sm:grid-cols-2">
            {progressContent.stats.map((stat) => (
              <Card key={stat.label} className="p-5">
                <span className="block text-sm text-secondary-text">
                  {stat.label}
                </span>
                <span className="mt-2 block text-3xl font-bold text-brand">
                  {stat.value}
                </span>
              </Card>
            ))}
          </div>
        </div>
        <ProjectProgressCard />
      </div>
    </section>
  );
}
