import { TaskHighlights } from "./TaskHighlights";
import { TaskListPreview } from "./TaskListPreview";

export function TasksSection() {
  return (
    <section id="tasks" className="scroll-mt-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <TaskHighlights />
        <TaskListPreview />
      </div>
    </section>
  );
}
