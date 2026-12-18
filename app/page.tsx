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
        title="Archery for students, across the island of Ireland"
        subhead="Sixteen affiliated college and university clubs, open to every skill level."
      />

      <section className="pb-14 md:pb-20" aria-labelledby="find-club">
        <div className="container-site">
          <div className="rounded-xl bg-surface p-6 sm:p-8 md:p-12">
            <SectionHeading display id="find-club" title="Find your club" action={{ href: "/clubs", label: "See all clubs" }} />
            <ul className="flex flex-wrap gap-2.5">
              {clubs.map((club) => (
                <li key={club.id}>
                  <Link
                    href={`/clubs#${club.id}`}
                    className="inline-flex min-h-[48px] items-center rounded-full border-[1.5px] border-line px-4 text-[15px] font-medium text-ink transition-colors sm:px-5 sm:text-[16px] duration-[120ms] hover:border-green hover:bg-green hover:text-white"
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
            <SectionHeading display id="whats-on" title="What's on" action={{ href: "/events", label: "All fixtures" }} />
            {/* The next event matters most, so it is the big one; the two after it are rows.
                Each links to its own entry on /events. */}
            <ul className="grid gap-4 md:grid-cols-[1.25fr_1fr] md:gap-5">
              {next.map((event, i) => {
                const d = dateBlock(event);
                if (i === 0) {
                  return (
                    <li key={event.id} className="flex md:row-span-2">
                      <Link
                        href={`/events#${event.id}`}
                        className="flex flex-1 flex-col rounded-xl bg-green p-6 text-white transition-colors duration-[120ms] hover:bg-green-dark sm:p-8 md:p-10"
                      >
                      <time
                        dateTime={dateTimeAttr(event)}
                        className="inline-flex items-baseline gap-2 self-start rounded-md bg-lime px-4 py-2.5 font-display text-ink"
                      >
                        <span className="text-[36px] leading-none font-extrabold tracking-[-0.02em] md:text-[48px]">{d.day}</span>
                        <span className="text-[21px] font-bold">{d.month}</span>
                      </time>
                      <h3 className="mt-6 text-[30px] leading-[1.05] text-white md:mt-auto md:pt-10 md:text-[36px]">{event.title}</h3>
                      <p className="mt-2 text-[18px] text-white/85">{event.venue}</p>
                      </Link>
                    </li>
                  );
                }
                return (
                  <li key={event.id} className="flex">
                    <Link
                      href={`/events#${event.id}`}
                      className="flex flex-1 items-center gap-5 rounded-xl border-[1.5px] border-line bg-surface p-5 transition-colors duration-[120ms] hover:border-green sm:p-6"
                    >
                    <time
                      dateTime={dateTimeAttr(event)}
                      className="flex w-[84px] shrink-0 flex-col font-display leading-none text-green"
                    >
                      <span className="text-[30px] font-extrabold tracking-[-0.02em]">{d.day}</span>
                      <span className="mt-1 text-[16px] font-bold text-ink">{d.month}</span>
                    </time>
                    <div className="min-w-0">
                      <h3 className="text-[24px] leading-[1.1] text-ink">{event.title}</h3>
                      <p className="mt-1 text-[16px] text-ink-muted">{event.venue}</p>
                    </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="pb-16 md:pb-24" aria-labelledby="getting-involved">
        <div className="container-site">
          <div className="grid items-center gap-8 rounded-xl bg-green-dark p-6 text-white sm:p-10 lg:grid-cols-2 lg:gap-10 lg:p-14">
            <h2 id="getting-involved" className="text-[clamp(30px,4vw,48px)] text-white">
              Never picked up a bow? Good.
            </h2>
            <ol className="grid gap-3">
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <Link
                    href={step.href}
                    className="flex min-h-[64px] items-center gap-4 rounded-[18px] bg-green px-5 py-4 font-display text-[19px] leading-tight font-bold tracking-[-0.015em] transition-colors duration-[120ms] hover:bg-green-bright md:text-[22px]"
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
