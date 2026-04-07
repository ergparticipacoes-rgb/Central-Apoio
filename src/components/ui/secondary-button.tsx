import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

const secondaryStyles =
  "inline-flex min-h-[3.25rem] min-w-0 max-w-full flex-wrap items-center justify-center rounded-2xl border border-amber-500/35 bg-stone-900/30 px-4 py-3.5 text-center text-base font-semibold leading-snug text-amber-100/95 shadow-sm shadow-black/20 backdrop-blur-sm transition-[transform,box-shadow,border-color,background-color] duration-300 hover:border-amber-400/55 hover:bg-amber-500/10 hover:shadow-md hover:shadow-amber-900/10 motion-safe:active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 sm:min-h-[3.5rem] sm:flex-nowrap sm:px-6";

export type SecondaryButtonProps = ComponentPropsWithoutRef<"a">;

export function SecondaryButton({ className, ...props }: SecondaryButtonProps) {
  return <a className={cn(secondaryStyles, className)} {...props} />;
}
