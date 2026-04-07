import { SectionBadge } from "@/components/ui/section-badge";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <header
      className={cn("w-full min-w-0 max-w-3xl", isCenter && "mx-auto text-center")}
    >
      {eyebrow ? <SectionBadge>{eyebrow}</SectionBadge> : null}
      <h2 className="text-balance font-bold leading-tight tracking-tight text-stone-50 sm:leading-snug lg:leading-snug text-[1.375rem] sm:text-[1.625rem] md:text-[1.875rem] lg:text-[2.25rem]">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-full text-base leading-relaxed text-stone-200 sm:mt-5 sm:max-w-[42rem] sm:text-[1.0625rem] lg:text-lg lg:leading-relaxed",
            isCenter ? "mx-auto" : "",
          )}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
