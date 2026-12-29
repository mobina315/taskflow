import { BarChart3 } from "lucide-react";
import { Badge, Card, Heading, Progress } from "@taskflow/ui";
import { progressContent } from "../../data/landing.data";
import { IconTile } from "../shared/IconTile";

export function ProjectProgressCard() {
  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <Heading level={3} size="lg">
          {progressContent.cardTitle}
        </Heading>
        <IconTile size="sm">
          <BarChart3 size={18} aria-hidden />
        </IconTile>
      </div>
      <div className="mt-6 grid gap-6">
        {progressContent.projects.map((project) => (
          <div key={project.name} className="grid gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-medium">{project.name}</span>
              <div className="flex items-center gap-2">
                <Badge tone={project.tone}>{project.status}</Badge>
                <span className="text-xs font-semibold text-secondary-text">
                  {project.value}٪
                </span>
              </div>
            </div>
            <Progress value={project.value} />
          </div>
        ))}
      </div>
    </Card>
  );
}
