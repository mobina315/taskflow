import { navLinks } from "../../data/landing.data";

export function NavbarLinks() {
  return (
    <nav
      aria-label="ناوبری اصلی"
      className="mx-auto hidden items-center gap-1 md:flex"
    >
      {navLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="rounded-sm px-3 py-2 text-sm font-medium text-secondary-text transition-colors hover:bg-surface-soft hover:text-brand"
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
