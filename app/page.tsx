import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { OG_IMAGE, SITE_URL, clubs, site } from "@/lib/content";
import { dateBlock, dateTimeAttr, splitEvents } from "@/lib/events";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | University Archery Clubs in Ireland` },
  description:
    "ISAA is the association for student archery across the island of Ireland. Find your college or university archery club, see upcoming intervarsities and get started.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} | University Archery Clubs in Ireland`,
    description: "Find your college or university archery club, see upcoming intervarsities and get started with ISAA.",
    url: "/",
    images: [OG_IMAGE],
  },
};

// Three steps on a dark band, each a link to the page that covers that step.
const STEPS = [
  { title: "Find your college's club", href: "/clubs" },
  { title: "Go to a beginners' session", href: "/getting-started" },
  { title: "Shoot at an intervarsity", href: "/events" },
];

export default function HomePage() {
  const { upcoming } = splitEvents();
  const next = upcoming.slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: site.name,
    alternateName: site.shortName,
    url: SITE_URL,
    logo: `${SITE_URL}/logo/isaa-mark-512.png`,
    email: site.email,
    sport: "Archery",
    areaServed: "IE",
    sameAs: [site.instagram, site.facebook].filter(Boolean),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Hero
        title={
          <>
            Archery for students, across the <mark>island of Ireland</mark>
          </>
        }
        subhead="Sixteen affiliated college and university clubs, open to every skill level."
        clubCount={clubs.length}
      />

      <section className="pb-14 md:pb-20" aria-labelledby="find-club">
        <div className="container-site">
          <div className="rounded-xl bg-surface p-6 sm:p-8 md:p-12">
            <SectionHeading id="find-club" title="Find your club" action={{ href: "/clubs", label: "See all clubs" }} />
            <ul className="flex flex-wrap gap-2.5">
              {clubs.map((club) => (
                <li key={club.id}>
                  <Link
                    href={`/clubs#${club.id}`}
                    className="inline-flex min-h-[48px] items-center rounded-full border-[1.5px] border-line px-5 text-[16px] font-medium text-ink transition-colors duration-[120ms] hover:border-green hover:bg-green hover:text-white"
                  >
                    {club.institution}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {next.length > 0 ? (
        <section className="pb-14 md:pb-20" aria-labelledby="whats-on">
          <div className="container-site">
            <SectionHeading id="whats-on" title="What's on" action={{ href: "/events", label: "All fixtures" }} />
            <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
              {next.map((event, i) => {
                const d = dateBlock(event);
                const lead = i === 0;
                return (
                  <li
                    key={event.id}
                    className={`rounded-lg border-[1.5px] p-6 ${lead ? "border-green bg-green text-white" : "border-line bg-surface text-ink"}`}
                  >
                    <time
                      dateTime={dateTimeAttr(event)}
                      className="inline-flex items-baseline gap-1.5 rounded-md bg-lime px-3.5 py-2 font-display text-ink"
                    >
                      <span className="text-[30px] leading-none font-extrabold tracking-[-0.02em]">{d.day}</span>
                      <span className="text-[16px] font-bold">{d.month}</span>
                    </time>
                    <h3 className={`mt-5 text-[24px] leading-[1.1] ${lead ? "text-white" : "text-ink"}`}>{event.title}</h3>
                    <p className={`mt-1.5 text-[15px] ${lead ? "text-white/85" : "text-ink-muted"}`}>{event.venue}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="pb-16 md:pb-24" aria-labelledby="getting-involved">
        <div className="container-site">
          <div className="grid items-center gap-8 rounded-xl bg-ink p-6 text-white sm:p-10 md:grid-cols-2 md:gap-10 md:p-14">
            <h2 id="getting-involved" className="text-white">
              Never picked up a bow? <span className="text-lime">Good.</span>
            </h2>
            <ol className="grid gap-3">
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <Link
                    href={step.href}
                    className="flex min-h-[64px] items-center gap-4 rounded-[18px] bg-ink-panel px-5 py-4 font-display text-[19px] leading-tight font-bold tracking-[-0.015em] transition-colors duration-[120ms] hover:bg-green-bright md:text-[22px]"
                  >
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange text-[18px] text-ink"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <span>
                      <span className="sr-only">Step {i + 1}: </span>
                      {step.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
