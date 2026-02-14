import Image from "next/image";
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

export default function PricingHero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden supports-[height:100dvh]:min-h-[100dvh]">
      <Image
        src="/PricingHero.svg"
        alt="Lombok Surf School pricing background"
        fill
        priority
        unoptimized
        className="object-cover"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/40" />

      <NavBar activeItem="pricing plan" />

      <div className="absolute left-4 right-4 top-20 z-20 md:left-10 md:right-auto md:top-[20%] md:max-w-[700px]">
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
          PRICING PLAN
        </h1>

        <p className="mt-3 max-w-[580px] text-sm leading-relaxed text-white/90 sm:text-base md:translate-y-[190px]">
          Clear, flexible rates for private coaching, group sessions, and surf-and-stay packages.
          Pick the plan that fits your level and schedule, then book your preferred dates.
        </p>

        <div className="mt-5 flex max-w-[600px] flex-wrap gap-2.5 md:translate-y-[200px]">
          <Pill
            variant="tinted"
            className="px-5 py-2.5 text-xs font-semibold tracking-[0.06em] sm:text-sm"
          >
            BEGINNER LESSON • FROM $45
          </Pill>
          <Pill
            variant="tinted"
            className="px-5 py-2.5 text-xs font-semibold tracking-[0.06em] sm:text-sm"
          >
            INTERMEDIATE COACHING • FROM $60
          </Pill>
          <Pill
            variant="tinted"
            className="px-5 py-2.5 text-xs font-medium tracking-[0.06em] sm:text-sm"
          >
            SURF &amp; STAY • FROM $220
          </Pill>
        </div>
      </div>

      <div className="absolute bottom-[calc(0.5rem+env(safe-area-inset-bottom))] left-1/2 z-20 flex -translate-x-1/2 -translate-y-[5px] items-center gap-3 sm:bottom-8 sm:left-5 sm:translate-x-0 md:bottom-10 md:left-10 md:translate-x-[1210px] md:translate-y-0">
        <IconButton icon="facebook" label="Facebook" />
        <IconButton icon="instagram" label="Instagram" />
        <IconButton icon="youtube" label="YouTube" />
        <IconButton icon="whatsapp" label="WhatsApp" />
      </div>
    </section>
  );
}
