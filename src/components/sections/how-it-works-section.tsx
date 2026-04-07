import { SectionViewTracker } from "@/components/tracking/section-view-tracker";
import { InfoCard } from "@/components/ui/info-card";
import { SectionContainer } from "@/components/ui/section-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppCta } from "@/components/ui/whatsapp-cta";
import { landingCopy } from "@/constants/copy";

export function HowItWorksSection() {
  const { howItWorks, cta } = landingCopy;

  return (
    <SectionContainer
      id={howItWorks.id}
      borderedTop
      sectionClassName="bg-[#0c0a09]"
    >
      <SectionViewTracker section="how_it_works" elementId={howItWorks.id} />
      <SectionHeading
        eyebrow={howItWorks.eyebrow}
        title={howItWorks.title}
        description={howItWorks.description}
      />
      <ol className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
        {howItWorks.steps.map((item) => (
          <li key={item.step}>
            <InfoCard className="relative h-full overflow-hidden border-stone-800/90 bg-gradient-to-b from-stone-900/50 to-stone-950 p-6 sm:p-8">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-amber-500/[0.06] blur-2xl"
              />
              <span className="inline-flex font-mono text-3xl font-bold tabular-nums text-amber-500/85">
                {item.step}
              </span>
              <h3 className="mt-5 text-base font-bold leading-snug text-stone-50 sm:text-[1.0625rem]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-300 sm:text-base">
                {item.body}
              </p>
            </InfoCard>
          </li>
        ))}
      </ol>

      <div className="mt-12 border-t border-stone-800/70 pt-10 sm:mt-14 sm:pt-12">
        <p className="mx-auto max-w-2xl text-center text-base font-medium leading-relaxed text-stone-100 sm:text-[1.0625rem]">
          {howItWorks.closingTagline}
        </p>
        <div className="mx-auto mt-8 flex max-w-md flex-col items-center sm:mt-10">
          <WhatsAppCta
            placement="como-funciona"
            label={howItWorks.blockCta}
            ariaLabel={`${howItWorks.blockCta}. Abre o WhatsApp da Central Vida Nova em nova aba.`}
            className="w-full justify-center sm:w-auto sm:min-w-[280px]"
          />
          <p className="mt-3 text-center text-xs font-medium text-stone-400 sm:text-sm">
            {howItWorks.blockCtaMicrocopy}
          </p>
          <p className="mt-1.5 text-center text-xs text-stone-500">
            {cta.microcopy}
          </p>
        </div>
      </div>
    </SectionContainer>
  );
}
