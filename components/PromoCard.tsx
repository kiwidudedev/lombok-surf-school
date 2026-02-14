import Image from "next/image";

type PromoCardProps = {
  title: string;
  date?: string;
  linkText?: string;
  thumbnailSrc?: string;
  thumbnailAlt?: string;
};

export default function PromoCard({
  title,
  date,
  linkText,
  thumbnailSrc,
  thumbnailAlt = ""
}: PromoCardProps) {
  return (
    <div className="w-full max-w-[330px] rounded-2xl border border-black/5 bg-white/95 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.18)] md:w-[210px] md:max-w-none md:rounded-xl md:px-3 md:py-2.5 lg:w-[240px]">
      <div className="flex items-center gap-3.5 md:gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold uppercase tracking-[0.06em] text-slate-800 md:text-[10px] md:tracking-[0.1em]">
            {title}
          </p>
          {date ? (
            <p className="mt-1 text-xs font-medium tracking-[0.04em] text-slate-500 md:mt-0.5 md:text-[9px] md:tracking-[0.06em]">
              {date}
            </p>
          ) : null}
          {linkText ? (
            <button
              type="button"
              className="mt-1.5 text-xs font-semibold tracking-[0.06em] text-slate-700 transition-colors hover:text-slate-900 md:text-[9px] md:tracking-[0.1em]"
            >
              {linkText}
            </button>
          ) : null}
        </div>
        <div className="relative h-[66px] w-[88px] overflow-hidden rounded-xl bg-slate-200 md:h-[48px] md:w-[60px] md:rounded-lg">
          {thumbnailSrc ? (
            <Image
              src={thumbnailSrc}
              alt={thumbnailAlt}
              fill
              className="object-cover"
              sizes="(max-width: 767px) 88px, 60px"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
