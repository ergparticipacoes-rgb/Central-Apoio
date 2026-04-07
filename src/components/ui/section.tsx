import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionSpacing = "default" | "compact" | "none";

const spacingClass: Record<SectionSpacing, string> = {
  default: "py-14 sm:py-16 md:py-20 lg:py-24 xl:py-[5.5rem]",
  compact: "py-11 sm:py-14 md:py-16",
  none: "",
};

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  borderedTop?: boolean;
  spacing?: SectionSpacing;
};

export function Section({
  id,
  children,
  className = "",
  borderedTop = false,
  spacing = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24",
        spacingClass[spacing],
        borderedTop && "border-t border-stone-800/80",
        className,
      )}
    >
      {children}
    </section>
  );
}
