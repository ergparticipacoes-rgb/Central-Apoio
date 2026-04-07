import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionBadgeProps = {
  children: ReactNode;
  className?: string;
  /** Pill do hero com indicador pulsante */
  variant?: "hero" | "inline";
};

export function SectionBadge({
  children,
  className,
  variant = "inline",
}: SectionBadgeProps) {
  if (variant === "hero") {
    return (
      <p
        className={cn(
          "mb-6 inline-flex max-w-prose items-center gap-2.5 rounded-full border border-amber-500/25 bg-amber-500/[0.07] px-4 py-2 text-xs font-medium text-amber-100/95 shadow-sm shadow-black/40 sm:text-sm",
          className,
        )}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-amber-400 opacity-40" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_14px_rgba(251,191,36,0.75)]" />
        </span>
        {children}
      </p>
    );
  }

  return (
    <p
      className={cn(
        "mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-500/90 sm:mb-5 sm:text-xs",
        className,
      )}
    >
      {children}
    </p>
  );
}
