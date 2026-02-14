type SocialIcon = "facebook" | "instagram" | "youtube" | "whatsapp";

type IconButtonProps = {
  icon: SocialIcon;
  label: string;
};

function Icon({ icon }: { icon: SocialIcon }) {
  const common = "h-[18px] w-[18px]";

  switch (icon) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M14 8h2V5h-2c-2.2 0-4 1.8-4 4v2H8v3h2v5h3v-5h2.2l.8-3H13V9c0-.6.4-1 1-1Z"
            fill="currentColor"
          />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="3" y="6" width="18" height="12" rx="4" stroke="currentColor" strokeWidth="2" />
          <path d="M10 9.5 15 12l-5 2.5v-5Z" fill="currentColor" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M12 4a8 8 0 0 0-6.9 12l-1 4 4-1A8 8 0 1 0 12 4Zm4.3 11.1c-.2.6-1.1 1.1-1.6 1.2-.4.1-.9.2-1.5 0-1-.3-2.3-1-3.3-2-.8-.8-1.5-1.8-1.8-2.7-.3-.7-.2-1.4-.2-1.5.1-.5.6-1.3 1.2-1.5.2-.1.4-.1.6-.1h.4c.2 0 .5.1.7.5.2.4.7 1.6.8 1.7.1.2.1.4 0 .6l-.3.5c-.1.1-.2.2-.3.4-.1.1-.2.3 0 .6.2.3.7 1.2 1.5 1.9 1 .9 1.8 1.2 2.1 1.4.3.2.4.1.6 0 .2-.2.8-.9 1-1.2.2-.3.4-.2.6-.1.2.1 1.5.7 1.7.8.2.1.4.2.4.3 0 .2 0 .8-.2 1.4Z"
            fill="currentColor"
          />
        </svg>
      );
    default:
      return null;
  }
}

export default function IconButton({ icon, label }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-white/60 bg-white/70 text-slate-800 shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-white/90 hover:shadow-md"
    >
      <Icon icon={icon} />
    </button>
  );
}
