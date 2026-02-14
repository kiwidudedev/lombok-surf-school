import Image from "next/image";
import Link from "next/link";
import IconButton from "@/components/IconButton";
import NavBar from "@/components/NavBar";
import Pill from "@/components/Pill";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden supports-[height:100dvh]:min-h-[100dvh]">
      <div
        className="fixed inset-x-0 -z-10 overflow-hidden"
        style={{
          top: "calc(env(safe-area-inset-top) * -1)",
          bottom: "calc(env(safe-area-inset-bottom) * -1)"
        }}
      >
        <div className="block md:hidden">
          <Image
            src="/lomboksurfhero.jpg"
            alt="Lombok Surf School hero background"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>

        <div className="hidden md:block">
          <Image
            src="/lomboksurfhero.svg?v=2"
            alt="Lombok Surf School hero background"
            fill
            priority
            unoptimized
            className="object-cover"
            sizes="100vw"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/5 to-black/35" />
      </div>

      <NavBar activeItem="home" />

      <div className="absolute left-4 right-4 top-20 z-20 md:left-10 md:right-10 md:top-[22%]">
        <h1 className="translate-y-[50px] text-center [font-family:var(--font-bebas)] text-[58px] leading-[0.86] uppercase tracking-[0.01em] text-[#0E2A2F]/90 drop-shadow-[0_2px_8px_rgba(255,255,255,0.2)] sm:text-[78px] md:text-[116px] lg:text-[144px] xl:text-[170px]">
          LOMBOK SURF SCHOOL
        </h1>
      </div>

      <div className="absolute bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-1/2 z-20 flex w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-[50px] flex-col items-center gap-2.5 md:bottom-10 md:left-auto md:right-10 md:w-auto md:translate-x-0 md:translate-y-0 md:items-end">
        <div className="flex flex-wrap justify-center gap-2.5 md:justify-end">
          <Link href="/pricing-plan" className="inline-flex">
            <Pill
              as="div"
              variant="filled"
              className="px-7 py-3.5 text-sm font-semibold tracking-[0.06em] md:px-6 md:py-3 md:text-xs lg:text-sm"
            >
              BOOK NOW
            </Pill>
          </Link>
          <Link href="/activities" className="inline-flex">
            <Pill
              as="div"
              variant="outline"
              className="px-7 py-3.5 text-sm font-medium tracking-[0.06em] md:px-6 md:py-3 md:text-xs lg:text-sm"
            >
              ACTIVITIES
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
