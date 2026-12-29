import { Badge, Heading, Text } from "@taskflow/ui";
import { heroContent } from "../../data/landing.data";
import { CheckList } from "../shared/CheckList";
import { CtaLinks } from "../shared/CtaLinks";

export function HeroContent() {
  return (
    <div className="grid justify-items-start gap-6">
      <Badge tone="info" dot>
        {heroContent.badge}
      </Badge>
      <Heading
        level={1}
        size="3xl"
        className="text-balance leading-[1.4] text-brand sm:text-4xl lg:text-5xl"
      >
        {heroContent.title}
      </Heading>
      <Text as="p" size="lg" tone="muted" className="max-w-xl leading-8">
        {heroContent.description}
      </Text>
      <CtaLinks
        primary={heroContent.primaryAction}
        secondary={heroContent.secondaryAction}
      />
      <CheckList
        items={heroContent.highlights}
        variant="simple"
        className="text-sm text-secondary-text"
      />
    </div>
  );
}
