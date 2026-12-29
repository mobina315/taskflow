import { Card, Heading, Text } from "@taskflow/ui";
import type { AboutHighlight } from "../../types/landing.types";
import { IconTile } from "../shared/IconTile";

export function AboutHighlightCard({
  icon: Icon,
  title,
  description,
}: AboutHighlight) {
  return (
    <Card className="flex items-start gap-4 p-5">
      <IconTile className="shrink-0">
        <Icon size={20} aria-hidden />
      </IconTile>
      <div>
        <Heading level={3} size="md">
          {title}
        </Heading>
        <Text as="p" tone="muted" className="mt-1 leading-7">
          {description}
        </Text>
      </div>
    </Card>
  );
}
