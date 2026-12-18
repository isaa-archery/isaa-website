import Image from "next/image";
import { asset } from "@/lib/base-path";
import { Button } from "@/components/Button";

// Homepage hero: headline left, and on the right a World Archery target face, its
// gold left clear, with two real ISAA photographs pinned to opposite corners (above the headline on phones), with one sticker fact. The photos are
// never tinted. Each print's caption sits bottom-right, clear of the print that
// overlaps its left side. The sticker repeats a fact from the subhead, so it is
// hidden from screen readers.

type HeroProps = {
  title: string;
  subhead: string;
};

const print = "absolute m-0 bg-white p-2.5 pb-10 shadow-photo";
const caption = "absolute right-3 bottom-2.5 font-display text-[14px] font-semibold text-ink md:text-[15px]";

export function Hero({ title, subhead }: HeroProps) {
  return (
    <section className="overflow-hidden" aria-labelledby="hero-heading">
      <div className="container-site grid items-center gap-8 pt-6 pb-14 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:pt-12 md:pb-24">
        <div>
          <h1
            id="hero-heading"
            className="text-[clamp(44px,6.2vw,72px)] leading-[0.95]"
          >
            {title}
          </h1>
          <p className="mt-6 max-w-[30ch] text-[19px] leading-snug md:text-[21px]">{subhead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/clubs" className="min-h-[54px] text-[18px]">
              Find your club
            </Button>
            <Button href="/getting-started" variant="secondary" className="min-h-[54px] text-[18px]">
              New to archery?
            </Button>
          </div>
        </div>

        <div className="relative order-first h-[310px] md:order-none md:h-[520px]">
          {/* Ten-zone target face in World Archery colours: white, black, blue, red, gold. */}
          <svg
            viewBox="0 0 200 200"
            aria-hidden="true"
            focusable="false"
            className="absolute top-1/2 left-1/2 aspect-square h-auto w-[min(100%,300px)] -translate-x-1/2 -translate-y-1/2 md:w-[min(100%,500px)]"
          >
            {[
              ["#ffffff", "#13201a"],
              ["#ffffff", "#13201a"],
              ["#000000", "#ffffff"],
              ["#000000", "#ffffff"],
              ["#00a2e8", "#13201a"],
              ["#00a2e8", "#13201a"],
              ["#e8202a", "#13201a"],
              ["#e8202a", "#13201a"],
              ["#ffe14d", "#13201a"],
              ["#ffe14d", "#13201a"],
            ].map(([fill, stroke], i) => (
              <circle key={i} cx="100" cy="100" r={99 - i * 9.9} fill={fill} stroke={stroke} strokeWidth="0.5" />
            ))}
            <path d="M97 100h6M100 97v6" stroke="#13201a" strokeWidth="0.6" />
          </svg>
          <figure className={`${print} top-0 right-1 h-[50%] w-[48%] rotate-3 animate-pin-in motion-reduce:animate-none md:right-0`}>
            <span className="relative block h-full w-full overflow-hidden">
              <Image
                src={asset("/photos/hero-full-draw.webp")}
                alt="An archer in a costume hat at full draw during the ISAA Halloween Shoot, with targets in the background"
                fill
                priority
                sizes="(min-width: 768px) 260px, 48vw"
                className="object-cover object-[30%_35%]"
              />
            </span>
            <figcaption className={caption}>Halloween Shoot</figcaption>
          </figure>

          <figure className={`${print} bottom-0 left-1 z-10 h-[38%] w-[48%] -rotate-4 animate-pin-in [animation-delay:180ms] motion-reduce:animate-none md:left-0`}>
            <span className="relative block h-full w-full overflow-hidden">
              <Image
                src={asset("/photos/about-squad.webp")}
                alt="A squad of student archers gathered on the shooting line at an ISAA intervarsity"
                fill
                sizes="(min-width: 768px) 260px, 48vw"
                className="object-cover object-center"
              />
            </span>
            <figcaption className={caption}>#firstcampanile</figcaption>
          </figure>

          <div
            aria-hidden="true"
            className="absolute top-2 left-2 z-20 grid h-24 w-24 -rotate-10 animate-stamp [animation-delay:700ms] motion-reduce:animate-none place-items-center rounded-full bg-lime p-3 text-center font-display text-[14px] leading-[1.05] font-extrabold text-ink md:top-0 md:left-0 md:h-32 md:w-32 md:text-[17px]"
          >
            No experience needed
          </div>
        </div>
      </div>
    </section>
  );
}
