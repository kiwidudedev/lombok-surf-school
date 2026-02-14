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

export default function ContactHero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden supports-[height:100dvh]:min-h-[100dvh]">
      <Image
        src="/ContactHero.svg"
        alt="Lombok Surf School contact background"
        fill
        priority
        unoptimized
        className="object-cover"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/40" />

      <NavBar activeItem="contact us" />

      <div className="absolute inset-x-4 top-20 z-20 pb-24 md:inset-x-10 md:top-[18%] md:pb-28">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="md:max-w-[540px]">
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
              CONTACT US
            </h1>
          </div>

          <div className="w-full md:max-w-[560px] md:origin-top-right md:translate-x-[-70px] md:translate-y-[20px] md:scale-[0.8]">
            <div className="rounded-[26px] border border-white/20 bg-[#10141C]/76 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.38)] backdrop-blur-[4px] md:p-7">
              <form className="text-white/90" action="#">
                <h2 className="text-base font-medium uppercase tracking-[0.22em] text-white/75 md:text-[26px] md:tracking-[0.24em]">
                  Contact Form
                </h2>

                <div className="mt-6 md:mt-7">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-[0.26em] text-white/60 md:text-base"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="John"
                    className="mt-2.5 w-full border-b border-white/15 bg-transparent pb-2.5 text-2xl font-semibold text-white/45 outline-none placeholder:text-white/35 focus:border-white/35 md:pb-3 md:text-[34px]"
                  />
                </div>

                <div className="mt-6 md:mt-7">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-[0.26em] text-white/60 md:text-base"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@email.com"
                    className="mt-2.5 w-full border-b border-white/15 bg-transparent pb-2.5 text-2xl font-semibold text-white/45 outline-none placeholder:text-white/35 focus:border-white/35 md:pb-3 md:text-[34px]"
                  />
                </div>

                <div className="mt-6 md:mt-7">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium uppercase tracking-[0.26em] text-white/60 md:text-base"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={2}
                    placeholder="How can we help?"
                    className="mt-2.5 w-full resize-none border-b border-white/15 bg-transparent pb-2.5 text-2xl font-semibold text-white/45 outline-none placeholder:text-white/35 focus:border-white/35 md:pb-3 md:text-[34px]"
                  />
                </div>

                <div className="mt-6 md:mt-8">
                  <button
                    type="button"
                    className="w-full rounded-full border border-white/30 bg-transparent py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white transition-colors hover:bg-white/10 md:py-4 md:text-base md:tracking-[0.3em]"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[calc(0.5rem+env(safe-area-inset-bottom))] left-1/2 z-20 hidden -translate-x-1/2 -translate-y-[5px] items-center gap-3 sm:bottom-8 sm:left-5 sm:translate-x-0 md:bottom-10 md:left-10 md:flex md:translate-y-0">
        <IconButton icon="facebook" label="Facebook" />
        <IconButton icon="instagram" label="Instagram" />
        <IconButton icon="youtube" label="YouTube" />
        <IconButton icon="whatsapp" label="WhatsApp" />
      </div>
    </section>
  );
}
