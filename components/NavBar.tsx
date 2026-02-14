import Link from "next/link";

type NavBarProps = {
  activeItem?: string;
};

const navItems = [
  { label: "home", href: "/" },
  { label: "about us", href: "/about-us" },
  { label: "activities", href: "/activities" },
  { label: "pricing plan", href: "/pricing-plan" },
  { label: "contact us", href: "/contact" }
];

function cx(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

export default function NavBar({ activeItem = "home" }: NavBarProps) {
  return (
    <nav className="absolute left-4 right-4 top-[calc(env(safe-area-inset-top)+0.75rem)] z-20 md:left-10 md:right-10 md:top-6">
      <div className="flex items-center justify-between gap-4">
        <ul className="flex flex-1 items-center gap-x-4 overflow-x-auto whitespace-nowrap pr-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:gap-x-6">
          {navItems.map((item) => {
            const isActive = item.label === activeItem;
            return (
              <li key={item.label}>
                {item.href.startsWith("/") ? (
                  <Link
                    href={item.href}
                    className={cx(
                      "relative text-[11px] font-medium tracking-[0.06em] transition-colors sm:text-xs",
                      "text-white/85 hover:text-white",
                      "after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:rounded-full after:bg-white/85 after:transition-transform",
                      isActive
                        ? "text-white after:scale-x-100"
                        : "after:scale-x-0 hover:after:scale-x-100"
                    )}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className={cx(
                      "relative text-[11px] font-medium tracking-[0.06em] transition-colors sm:text-xs",
                      "text-white/85 hover:text-white",
                      "after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:rounded-full after:bg-white/85 after:transition-transform",
                      isActive
                        ? "text-white after:scale-x-100"
                        : "after:scale-x-0 hover:after:scale-x-100"
                    )}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <div className="hidden rounded-full bg-[#063A47] px-4 py-2 text-xs font-medium text-white shadow-sm sm:block sm:px-5 sm:py-2.5 sm:text-sm md:px-6 md:py-3">
          +62 812 3456 7890
        </div>
      </div>
    </nav>
  );
}
