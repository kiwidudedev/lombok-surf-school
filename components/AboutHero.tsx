import Image from "next/image";
import Link from "next/link";
import IconButton from "@/components/IconButton";
import NavBar from "@/components/NavBar";
import Pill from "@/components/Pill";

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
      <path
        d="M12 21s6-5.7 6-11a6 6 0 1 0-12 0c0 5.3 6 11 6 11Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="10" r="2.2" fill="currentColor" />
    </svg>
  );
}

export default function AboutHero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden supports-[height:100dvh]:min-h-[100dvh]">
      <Image
        src="/about-hero.svg"
        alt="Lombok Surf School about background"
        fill
        priority
        unoptimized
        className="object-cover"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/40" />

      <NavBar activeItem="about us" />

      <div className="absolute left-4 right-4 top-20 z-20 md:left-10 md:right-auto md:top-[20%] md:max-w-[620px]">
        <Pill
          as="div"
          variant="dark"
          interactive={false}
          className="flex w-fit items-center gap-2 px-4 py-2 backdrop-blur-0"
        >
          <PinIcon />
          <span className="text-sm font-medium">Lombok, Indonesia</span>
        </Pill>

        <h1 className="mt-4 [font-family:var(--font-bebas)] text-[64px] leading-[0.88] uppercase tracking-[0.02em] text-white/95 drop-shadow-[0_4px_16px_rgba(0,0,0,0.35)] sm:text-[82px] md:text-[108px] lg:text-[124px]">
          ABOUT US
        </h1>

        <p className="mt-3 max-w-[560px] text-sm leading-relaxed text-white/90 sm:text-base">
          Lombok Surf School is a local team of instructors and ocean guides focused on safe,
          progressive coaching for every level. We run daily surf lessons, surf-and-stay options,
          and guided sessions across Lombok&apos;s best breaks.
        </p>
      </div>

      <div className="absolute bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-1/2 z-20 flex w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-[50px] flex-col items-center gap-2.5 md:bottom-10 md:left-auto md:right-10 md:w-auto md:translate-x-0 md:translate-y-0 md:items-end">
        <div className="flex flex-wrap justify-center gap-2.5 md:justify-end">
          <Link href="/pricing-plan" className="inline-flex">
            <Pill
              as="div"
              variant="filled"
              className="px-7 py-3.5 text-sm font-semibold tracking-[0.06em] md:px-6 md:py-3 md:text-xs lg:text-sm"
            >
              BOOK LESSON
            </Pill>
          </Link>
          <Link href="/pricing-plan" className="inline-flex">
            <Pill
              as="div"
              variant="outline"
              className="px-7 py-3.5 text-sm font-medium tracking-[0.06em] md:px-6 md:py-3 md:text-xs lg:text-sm"
            >
              VIEW PRICING
            </Pill>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-[calc(0.5rem+env(safe-area-inset-bottom))] left-1/2 z-20 flex -translate-x-1/2 -translate-y-[5px] items-center gap-3 sm:bottom-8 sm:left-5 sm:translate-x-0 md:bottom-10 md:left-10 md:translate-y-0">
        <IconButton icon="facebook" label="Facebook" />
        <IconButton icon="instagram" label="Instagram" />
        <IconButton icon="youtube" label="YouTube" />
        <IconButton icon="whatsapp" label="WhatsApp" />
      </div>
    </section>
  );
}
