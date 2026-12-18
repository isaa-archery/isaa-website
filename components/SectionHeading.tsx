import Link from "next/link";

// H2 + optional intro, with an optional "see all" link on the right on wide screens
// (beneath on phones). `as` lets pages that already have an H1 keep a correct
// heading hierarchy.

type SectionHeadingProps = {
  title: React.ReactNode;
  intro?: React.ReactNode;
  id?: string;
  as?: "h1" | "h2";
  action?: { href: string; label: string };
  /** Homepage size (48px): a section heading with no page title above it. */
  display?: boolean;
  className?: string;
};

export function SectionHeading({ title, intro, id, as: Tag = "h2", action, display = false, className = "" }: SectionHeadingProps) {
  return (
    <div className={`mb-8 ${className}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <Tag id={id} className={display ? "text-[clamp(30px,4vw,48px)]" : undefined}>
          {title}
        </Tag>
        {action ? (
          <Link
            href={action.href}
            className="inline-flex min-h-[44px] shrink-0 items-center self-start font-bold text-green underline decoration-orange decoration-2 underline-offset-[6px] transition-colors duration-[120ms] hover:text-green-dark sm:self-auto"
          >
            {action.label}
          </Link>
        ) : null}
      </div>
      {intro ? <div className="mt-3 text-ink-muted [&_p]:max-w-[68ch]">{typeof intro === "string" ? <p>{intro}</p> : intro}</div> : null}
    </div>
  );
}
