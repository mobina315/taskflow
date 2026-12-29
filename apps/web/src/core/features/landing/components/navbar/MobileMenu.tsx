import Link from "next/link";
import { Button } from "@taskflow/ui";
import { navActions, navLinks } from "../../data/landing.data";

export function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <nav
      id="landing-mobile-nav"
      aria-label="ناوبری موبایل"
      className="border-t border-border bg-surface px-4 pb-4 pt-2 md:hidden"
    >
      <div className="grid gap-1">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className="rounded-md px-3 py-2.5 text-sm font-medium text-text hover:bg-surface-soft"
          >
            {link.label}
          </a>
        ))}
        <Link
          href={navActions.login.href}
          onClick={onNavigate}
          className="rounded-md px-3 py-2.5 text-sm font-medium text-text hover:bg-surface-soft"
        >
          {navActions.login.label}
        </Link>
        <Button asChild className="mt-2 w-full">
          <Link href={navActions.getStarted.href} onClick={onNavigate}>
            {navActions.getStarted.label}
          </Link>
        </Button>
      </div>
    </nav>
  );
}
