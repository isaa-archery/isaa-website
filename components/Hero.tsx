import Image from "next/image";
import { asset } from "@/lib/base-path";
import { Button } from "@/components/Button";

// Homepage hero: headline left, two real ISAA photographs pinned up like prints on
// the right (above the headline on phones), with two sticker facts. The photos are
// never tinted. Each print's caption sits bottom-right, clear of the print that
// overlaps its left side. The stickers repeat facts from the subhead, so they are
// hidden from screen readers.

type HeroProps = {
  /** The headline. Wrap the phrase to highlight in <mark>. */
  title: React.ReactNode;
  subhead: string;
  clubCount: number;
};

const print = "absolute m-0 bg-white p-2.5 pb-10 shadow-photo";
const caption = "absolute right-3 bottom-2.5 font-display text-[14px] font-semibold text-ink md:text-[15px]";

export function Hero({ title, subhead, clubCount }: HeroProps) {
  return (
    <section className="overflow-hidden" aria-labelledby="hero-heading">
      <div className="container-site grid items-center gap-8 pt-6 pb-14 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:pt-12 md:pb-24">
        <div>
          <h1
            id="hero-heading"
            className="text-[clamp(44px,6.2vw,80px)] leading-[0.95] [&_mark]:bg-transparent [&_mark]:bg-[linear-gradient(transparent_58%,var(--color-lime)_58%,var(--color-lime)_92%,transparent_92%)] [&_mark]:box-decoration-clone [&_mark]:px-1 [&_mark]:text-inherit"
          >
            {title}
          </h1>
          <p className="mt-6 max-w-[30ch] text-[19px] leading-snug md:text-[21px]">{subhead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/clubs" className="min-h-[54px] text-[18px]">
              Find your club <span aria-hidden="true">→</span>
            </Button>
            <Button href="/getting-started" variant="secondary" className="min-h-[54px] text-[18px]">
              New to archery?
            </Button>
          </div>
        </div>

        <div className="relative order-first h-[310px] md:order-none md:h-[520px]">
          <figure className={`${print} top-0 right-1 h-[250px] w-[60%] rotate-3 md:right-0 md:h-[420px] md:w-[min(360px,78%)]`}>
            <span className="relative block h-full w-full overflow-hidden">
              <Image
                src={asset("/photos/hero-full-draw.webp")}
                alt="An archer in a costume hat at full draw during the ISAA Halloween Shoot, with targets in the background"
                fill
                priority
                sizes="(min-width: 768px) 360px, 60vw"
                className="object-cover object-[30%_35%]"
              />
            </span>
            <figcaption className={caption}>Halloween Shoot</figcaption>
          </figure>

          <figure className={`${print} bottom-0 left-1 z-10 h-[150px] w-[52%] -rotate-4 md:left-0 md:h-[250px] md:w-[min(300px,64%)]`}>
            <span className="relative block h-full w-full overflow-hidden">
              <Image
                src={asset("/photos/about-squad.webp")}
                alt="A squad of student archers gathered on the shooting line at an ISAA intervarsity"
                fill
                sizes="(min-width: 768px) 300px, 52vw"
                className="object-cover object-center"
              />
            </span>
            <figcaption className={caption}>#firstcampanile</figcaption>
          </figure>

          <div
            aria-hidden="true"
            className="absolute top-2 left-2 z-20 grid h-24 w-24 -rotate-10 place-items-center rounded-full bg-lime p-3 text-center font-display text-[14px] leading-[1.05] font-extrabold text-ink md:top-auto md:bottom-[150px] md:-right-3 md:left-auto md:h-32 md:w-32 md:text-[17px]"
          >
            No experience needed
          </div>
          <div
            aria-hidden="true"
            className="absolute top-6 left-6 z-20 hidden h-28 w-28 rotate-8 place-items-center rounded-full bg-green text-center font-display text-[17px] leading-[1.05] font-extrabold text-white lg:grid"
          >
            {clubCount} clubs
          </div>
        </div>
      </div>
    </section>
  );
}
