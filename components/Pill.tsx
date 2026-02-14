import type { ReactNode } from "react";

type PillVariant = "filled" | "outline" | "dark" | "tinted";

type PillProps = {
  children: ReactNode;
  variant?: PillVariant;
  className?: string;
  as?: "button" | "div";
  interactive?: boolean;
};

const variantClasses: Record<PillVariant, string> = {
  filled:
    "bg-white text-slate-900 shadow-[0_10px_30px_rgba(0,0,0,0.18)]",
  outline: "bg-transparent border border-white/45 text-white",
  dark: "bg-black/35 border border-white/20 text-white",
  tinted:
    "bg-[#0E4C57]/85 border border-[#0E4C57]/90 text-white shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
};

function cx(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

export default function Pill({
  children,
  variant = "filled",
  className,
  as = "button",
  interactive = true
}: PillProps) {
  const baseClasses = cx(
    "rounded-full transition-all duration-200 whitespace-nowrap",
    interactive &&
      "hover:scale-[1.02] hover:shadow-[0_12px_34px_rgba(0,0,0,0.2)]",
    variantClasses[variant],
    className
  );

  if (as === "div") {
    return <div className={baseClasses}>{children}</div>;
  }

  return (
    <button type="button" className={baseClasses}>
      {children}
    </button>
  );
}
