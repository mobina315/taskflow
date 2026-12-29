import { HeroContent } from "./HeroContent";
import { HeroIllustration } from "./HeroIllustration";

const heroBackground = [
  "radial-gradient(56rem 30rem at 88% -12%, color-mix(in srgb, var(--color-accent) 22%, transparent), transparent 62%)",
  "radial-gradient(42rem 26rem at 4% 6%, color-mix(in srgb, var(--color-cream) 85%, transparent), transparent 68%)",
  "var(--color-bg)",
].join(", ");

export function HeroSection() {
  return (
    <section style={{ background: heroBackground }}>
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
        <HeroContent />
        <HeroIllustration />
      </div>
    </section>
  );
}
