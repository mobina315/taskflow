import Link from "next/link";
import { Button } from "@taskflow/ui";
import { navActions } from "../../data/landing.data";

export function NavbarActions() {
  return (
    <div className="ms-auto hidden items-center gap-2 md:flex">
      <Button asChild variant="ghost">
        <Link href={navActions.login.href}>{navActions.login.label}</Link>
      </Button>
      <Button asChild>
        <Link href={navActions.getStarted.href}>
          {navActions.getStarted.label}
        </Link>
      </Button>
    </div>
  );
}
