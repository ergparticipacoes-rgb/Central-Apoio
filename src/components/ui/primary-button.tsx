import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

const primaryStyles =
  "inline-flex min-h-[3.25rem] min-w-0 max-w-full flex-wrap items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-500 to-amber-600 px-4 py-3.5 text-base font-semibold text-stone-950 shadow-lg shadow-amber-950/30 ring-1 ring-amber-400/25 transition-[transform,box-shadow,background-color,filter] duration-300 motion-safe:hover:brightness-[1.03] hover:from-amber-400 hover:via-amber-500 hover:to-amber-500 hover:shadow-xl hover:shadow-amber-900/35 hover:ring-amber-300/35 motion-safe:active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:min-h-[3.5rem] sm:flex-nowrap sm:px-8";

export type PrimaryButtonProps = ComponentPropsWithoutRef<"a">;

export function PrimaryButton({ className, ...props }: PrimaryButtonProps) {
  return <a className={cn(primaryStyles, className)} {...props} />;
}
