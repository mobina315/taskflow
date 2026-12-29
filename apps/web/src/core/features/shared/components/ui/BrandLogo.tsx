import Link from "next/link";

export function BrandLogo({
  href = "/",
  className,
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="TaskFlow"
      className={["inline-flex items-center", className]
        .filter(Boolean)
        .join(" ")}
    >
      <bdi dir="ltr">
        Task<span className="text-accent">Flow</span>
      </bdi>
    </Link>
  );
}
