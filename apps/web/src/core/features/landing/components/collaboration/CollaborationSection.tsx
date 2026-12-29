import { collaborationContent } from "../../data/landing.data";
import { CheckList } from "../shared/CheckList";
import { SectionHeading } from "../shared/SectionHeading";
import { ActivityFeed } from "./ActivityFeed";

export function CollaborationSection() {
  return (
    <section
      id="collaboration"
      className="scroll-mt-20 border-y border-border bg-surface"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <ActivityFeed />
        <div className="order-1 grid gap-5 lg:order-2">
          <SectionHeading {...collaborationContent.intro} />
          <CheckList items={collaborationContent.points} />
        </div>
      </div>
    </section>
  );
}
