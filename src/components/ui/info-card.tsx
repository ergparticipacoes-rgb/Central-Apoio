import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type InfoCardProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  children: ReactNode;
  interactive?: boolean;
};

const surface =
  "rounded-2xl border border-stone-800/90 bg-gradient-to-b from-stone-900/55 to-stone-950/95 shadow-[0_20px_44px_-24px_rgba(0,0,0,0.75)] ring-1 ring-white/[0.04]";

const interactiveStyles =
  "transition-[transform,box-shadow,border-color,ring-color] duration-300 motion-safe:hover:-translate-y-0.5 hover:border-amber-500/22 hover:shadow-[0_26px_52px_-26px_rgba(0,0,0,0.85)] hover:ring-amber-500/10";

export function InfoCard({
  children,
  className,
  interactive = true,
  ...props
}: InfoCardProps) {
  return (
    <div
      className={cn(surface, interactive && interactiveStyles, className)}
      {...props}
    >
      {children}
    </div>
  );
}
