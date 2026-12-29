import { Card, Heading, Text } from "@taskflow/ui";
import type { IconFeatureCard } from "../../types/landing.types";
import { IconTile } from "../shared/IconTile";

export function FeatureCard({
  icon: Icon,
  title,
  description,
}: IconFeatureCard) {
  return (
    <Card className="grid content-start gap-4 p-6">
      <IconTile>
        <Icon size={20} aria-hidden />
      </IconTile>
      <Heading level={3} size="lg">
        {title}
      </Heading>
      <Text as="p" tone="muted" className="leading-7">
        {description}
      </Text>
    </Card>
  );
}
