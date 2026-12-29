import { BarChart3, Check } from "lucide-react";
import { Badge, Card, Progress } from "@taskflow/ui";
import { heroPreview } from "../../data/landing.data";
import { IconTile } from "../shared/IconTile";

export function HeroIllustration() {
  return (
    <div className="relative grid justify-items-center py-6" aria-hidden>
      <Card className="w-full max-w-md p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <IconTile size="sm">
              <BarChart3 size={18} />
            </IconTile>
            <div>
              <span className="block text-sm font-semibold">
                {heroPreview.projectName}
              </span>
              <span className="block text-xs text-secondary-text">
                {heroPreview.teamName}
              </span>
            </div>
          </div>
          <Badge tone="success">{heroPreview.progressLabel}</Badge>
        </div>
        <div className="mt-6 grid gap-5">
          {heroPreview.tasks.map((task) => (
            <div key={task.title} className="grid gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium">{task.title}</span>
                <Badge tone={task.tone}>{task.status}</Badge>
              </div>
              <Progress value={task.progress} />
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-secondary-text">
          <span>{heroPreview.footerLeft}</span>
          <span>{heroPreview.footerRight}</span>
        </div>
      </Card>
      <Card className="grid gap-1 px-5 py-4 lg:absolute lg:start-0 lg:bottom-0 lg:max-w-60">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-full bg-success-soft text-success">
            <Check size={16} />
          </span>
          <div>
            <span className="block text-xs font-semibold">
              {heroPreview.completedTitle}
            </span>
            <span className="block text-xs text-secondary-text">
              {heroPreview.completedTask}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}
