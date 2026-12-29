import { Text } from "@taskflow/ui";
import { BrandLogo } from "@/core/features/shared/components/ui/BrandLogo";
import { footerContent } from "../../data/landing.data";
import { FooterLinks } from "./FooterLinks";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div className="grid content-start gap-3">
          <BrandLogo className="w-fit text-xl font-bold text-brand" />
          <Text as="p" tone="muted" className="max-w-sm leading-7">
            {footerContent.description}
          </Text>
        </div>
        <FooterLinks />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs text-secondary-text sm:px-6 lg:px-8">
          <span>{footerContent.copyright}</span>
          <span>{footerContent.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
