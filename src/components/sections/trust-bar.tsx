import { SectionViewTracker } from "@/components/tracking/section-view-tracker";
import { InfoCard } from "@/components/ui/info-card";
import { SectionContainer } from "@/components/ui/section-container";
import { landingCopy } from "@/constants/copy";

export function TrustBar() {
  const { confidenceStrip } = landingCopy;

  return (
    <SectionContainer
      id={confidenceStrip.id}
      borderedTop
      spacing="default"
      sectionClassName="border-b border-stone-800/50 bg-stone-900/30 ring-1 ring-inset ring-white/[0.04]"
    >
      <SectionViewTracker section="trust_bar" elementId={confidenceStrip.id} />

      <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-12 lg:mb-14">
        <h2 className="text-balance break-words bg-gradient-to-b from-amber-100 via-amber-200 to-amber-400/95 bg-clip-text pb-0.5 text-[1.375rem] font-bold leading-tight tracking-tight text-transparent sm:text-[1.625rem] sm:leading-snug md:text-[1.875rem] lg:text-[2.25rem] lg:leading-snug">
          {confidenceStrip.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-stone-200 sm:mt-5 sm:text-[1.0625rem] lg:text-lg">
          {confidenceStrip.subtitle}
        </p>
        <p className="mx-auto mt-5 max-w-xl border-t border-stone-800/70 pt-5 text-sm font-medium italic leading-relaxed text-stone-400 sm:mt-6 sm:text-base">
          {confidenceStrip.trustLine}
        </p>
      </header>

      <ul className="grid gap-3 sm:grid-cols-3 sm:gap-5 lg:gap-6">
        {confidenceStrip.items.map((item, i) => (
          <li key={item.title}>
            <InfoCard className="group h-full p-6 sm:p-7">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/12 text-xs font-bold tabular-nums text-amber-400/95 ring-1 ring-amber-500/25 transition duration-300 group-hover:bg-amber-500/18">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-bold text-stone-50 sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-400 sm:text-base">
                {item.text}
              </p>
            </InfoCard>
          </li>
        ))}
      </ul>

      <p className="mx-auto mt-10 max-w-3xl text-center text-sm font-semibold leading-relaxed text-stone-50 sm:mt-12 sm:text-[1.0625rem]">
        {confidenceStrip.closing}
      </p>
    </SectionContainer>
  );
}
