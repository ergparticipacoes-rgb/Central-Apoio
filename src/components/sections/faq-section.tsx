import { SectionViewTracker } from "@/components/tracking/section-view-tracker";
import { InfoCard } from "@/components/ui/info-card";
import { SectionContainer } from "@/components/ui/section-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { landingCopy } from "@/constants/copy";

export function FAQSection() {
  const { faq } = landingCopy;

  return (
    <SectionContainer
      id={faq.id}
      borderedTop
      sectionClassName="bg-[#0c0a09]"
    >
      <SectionViewTracker section="faq" elementId={faq.id} />
      <SectionHeading
        align="center"
        eyebrow={faq.eyebrow}
        title={faq.title}
        description={faq.description}
      />
      <InfoCard
        interactive={false}
        className="mx-auto mt-10 max-w-3xl divide-y divide-stone-800/90 rounded-3xl bg-stone-950/50 p-2 shadow-[0_20px_48px_-28px_rgba(0,0,0,0.75)] sm:mt-12 sm:p-0 lg:mt-14"
        aria-label="Lista de perguntas frequentes"
      >
        {faq.items.map((item) => (
          <details
            key={item.q}
            className="group px-4 py-3.5 sm:px-7 sm:py-5 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="group flex min-w-0 cursor-pointer list-none items-start justify-between gap-3 rounded-xl px-1 py-0.5 text-left transition-colors duration-200 hover:bg-stone-900/35">
              <h3 className="min-w-0 flex-1 break-words text-base font-bold leading-snug text-stone-50 transition-colors group-hover:text-stone-50 group-open:text-amber-100/95 sm:leading-snug">
                {item.q}
              </h3>
              <span
                className="mt-0.5 shrink-0 text-lg font-light leading-none text-amber-500/90 transition duration-200 group-open:rotate-45"
                aria-hidden
              >
                +
              </span>
            </summary>
            <p className="mt-3 break-words pb-0.5 text-base leading-relaxed text-stone-200">
              {item.a}
            </p>
          </details>
        ))}
      </InfoCard>
    </SectionContainer>
  );
}
