import { tasksContent } from "../../data/landing.data";
import { CheckList } from "../shared/CheckList";
import { SectionHeading } from "../shared/SectionHeading";

export function TaskHighlights() {
  return (
    <div className="grid gap-5">
      <SectionHeading {...tasksContent.intro} />
      <CheckList items={tasksContent.capabilities} />
    </div>
  );
}
