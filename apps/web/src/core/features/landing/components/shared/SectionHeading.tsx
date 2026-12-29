import { Badge, Heading, Text } from "@taskflow/ui";
import type { SectionIntro } from "../../types/landing.types";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
}: SectionIntro & { align?: "start" | "center" }) {
  const centered = align === "center";
  return (
    <div
      className={
        centered
          ? "mx-auto grid max-w-2xl justify-items-center gap-4 text-center"
          : "grid gap-5"
      }
    >
      <Badge tone="info">{eyebrow}</Badge>
      <Heading
        level={2}
        size="3xl"
        className={centered ? "text-brand" : "text-balance text-brand"}
      >
        {title}
      </Heading>
      <Text
        as="p"
        size="md"
        tone="muted"
        className={centered ? undefined : "leading-8"}
      >
        {description}
      </Text>
    </div>
  );
}
