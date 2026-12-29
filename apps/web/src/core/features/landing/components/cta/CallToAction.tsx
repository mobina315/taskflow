import { Heading, Text } from "@taskflow/ui";
import { ctaContent } from "../../data/landing.data";
import { CtaLinks } from "../shared/CtaLinks";

const ctaBackground = [
  "radial-gradient(28rem 18rem at 90% 10%, color-mix(in srgb, var(--color-accent) 45%, transparent), transparent 65%)",
  "radial-gradient(24rem 16rem at 8% 95%, color-mix(in srgb, var(--color-danger) 40%, transparent), transparent 60%)",
  "var(--color-brand)",
].join(", ");

export function CallToAction() {
  return (
    <section className="pb-16 sm:pb-20 lg:pb-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className="grid justify-items-center gap-5 rounded-lg px-6 py-12 text-center text-on-brand sm:px-10 sm:py-16"
          style={{ background: ctaBackground }}
        >
          <Heading
            level={2}
            size="3xl"
            className="max-w-2xl text-balance text-on-brand"
          >
            {ctaContent.title}
          </Heading>
          <Text
            as="p"
            size="md"
            className="max-w-xl leading-8 text-on-brand/85"
          >
            {ctaContent.description}
          </Text>
          <CtaLinks
            primary={ctaContent.primaryAction}
            secondary={ctaContent.secondaryAction}
            primaryVariant="secondary"
            align="center"
          />
          <Text as="p" size="xs" className="text-on-brand/75">
            {ctaContent.note}
          </Text>
        </div>
      </div>
    </section>
  );
}
