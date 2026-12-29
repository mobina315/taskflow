import { Card, Heading, Text } from "@taskflow/ui";
import type { OrganizationStep } from "../../types/landing.types";
import { IconTile } from "../shared/IconTile";

export function OrganizationStepCard({
  step,
  icon: Icon,
  title,
  description,
}: OrganizationStep & { step: number }) {
  return (
    <Card className="grid content-start gap-3 p-6">
      <div className="flex items-center justify-between gap-2">
        <IconTile>
          <Icon size={20} aria-hidden />
        </IconTile>
        <span className="text-sm font-semibold text-secondary-text">
          گام {step}
        </span>
      </div>
      <Heading level={3} size="lg">
        {title}
      </Heading>
      <Text as="p" tone="muted" className="leading-7">
        {description}
      </Text>
    </Card>
  );
}
