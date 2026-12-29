import { Users } from "lucide-react";
import { Card, Heading } from "@taskflow/ui";
import { collaborationContent } from "../../data/landing.data";
import { IconTile } from "../shared/IconTile";

export function ActivityFeed() {
  return (
    <Card className="order-2 p-4 sm:p-6 lg:order-1">
      <div className="flex items-center gap-2">
        <IconTile size="sm">
          <Users size={18} aria-hidden />
        </IconTile>
        <Heading level={3} size="lg">
          {collaborationContent.cardTitle}
        </Heading>
      </div>
      <ul className="mt-5 grid gap-4">
        {collaborationContent.activities.map((activity) => (
          <li key={activity.message} className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cream text-sm font-bold text-brand">
              {activity.initial}
            </span>
            <div className="min-w-0">
              <span className="block text-sm">
                <strong className="font-semibold">{activity.name}</strong>{" "}
                <span className="text-secondary-text">{activity.message}</span>
              </span>
              <span className="mt-1 block text-xs text-secondary-text">
                {activity.time}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
