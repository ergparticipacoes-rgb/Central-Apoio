import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionImageFrameProps = {
  children: ReactNode;
  className?: string;
  /** Overlay escuro para legibilidade / tom institucional */
  overlay?: "subtle" | "medium" | "strong";
};

const overlayClass: Record<NonNullable<SectionImageFrameProps["overlay"]>, string> = {
  subtle: "bg-gradient-to-t from-stone-950/55 via-stone-950/10 to-stone-950/25",
  medium: "bg-gradient-to-tr from-stone-950/80 via-stone-950/35 to-stone-950/20",
  strong: "bg-stone-950/45",
};

/**
 * Moldura consistente para fotos da landing (borda, canto, anel).
 */
export function SectionImageFrame({
  children,
  className,
  overlay = "subtle",
}: SectionImageFrameProps) {
  return (
    <div
      className={cn(
        "relative w-full max-w-full overflow-hidden rounded-3xl ring-1 ring-stone-700/45 shadow-[0_24px_56px_-28px_rgba(0,0,0,0.75)]",
        className,
      )}
    >
      {children}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 motion-safe:transition-opacity",
          overlayClass[overlay],
        )}
      />
    </div>
  );
}
