import Link from "next/link";
import { footerLinks } from "../../data/landing.data";

const linkClass =
  "w-fit rounded-sm py-1 text-secondary-text hover:text-brand";

export function FooterLinks() {
  return (
    <nav
      aria-label="ناوبری پانوشت"
      className="grid content-start gap-2 text-sm md:justify-items-end"
    >
      {footerLinks.map((link) =>
        link.href.startsWith("#") ? (
          <a key={link.href} href={link.href} className={linkClass}>
            {link.label}
          </a>
        ) : (
          <Link key={link.href} href={link.href} className={linkClass}>
            {link.label}
          </Link>
        ),
      )}
    </nav>
  );
}
