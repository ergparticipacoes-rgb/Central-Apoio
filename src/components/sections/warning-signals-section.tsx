import Image from "next/image";
import { SectionViewTracker } from "@/components/tracking/section-view-tracker";
import { InfoCard } from "@/components/ui/info-card";
import { SectionContainer } from "@/components/ui/section-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionImageFrame } from "@/components/ui/section-image-frame";
import { WhatsAppCta } from "@/components/ui/whatsapp-cta";
import { landingCopy } from "@/constants/copy";
import { landingImages } from "@/constants/images";
import { site } from "@/constants/site";

export function WarningSignalsSection() {
  const { section, items } = landingCopy.alertSigns;

  return (
    <SectionContainer
      id={site.anchors.alerts}
      sectionClassName="bg-stone-950"
    >
      <SectionViewTracker section="warning_signals" elementId={site.anchors.alerts} />
      <SectionHeading
        eyebrow={section.eyebrow}
        title={section.title}
        description={section.description}
      />
      <div className="mt-8 sm:mt-10">
        <SectionImageFrame
          overlay="subtle"
          className="mx-auto aspect-[2.2/1] max-h-[13rem] w-full max-w-3xl sm:aspect-[2.4/1] sm:max-h-[15rem] lg:max-h-[17rem]"
        >
          <Image
            src={landingImages.alertSigns.src}
            alt={landingImages.alertSigns.alt}
            fill
            sizes="(max-width: 1024px) calc(100vw - 2rem), 48rem"
            loading="lazy"
            quality={78}
            className="max-w-full object-cover object-[center_25%]"
          />
        </SectionImageFrame>
      </div>
      <ul className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:mt-14 lg:gap-5">
        {items.map((item) => (
          <li key={item.title}>
            <InfoCard className="flex min-h-[5.5rem] items-start gap-4 border-stone-800/90 bg-gradient-to-br from-stone-900/45 to-stone-950/90 p-5 sm:p-6">
              <span
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500 shadow-[0_0_0_3px_rgba(245,158,11,0.2)]"
                aria-hidden
              />
              <p className="text-base font-semibold leading-snug text-stone-50 sm:leading-snug">
                {item.title}
              </p>
            </InfoCard>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-col gap-4 border-t border-stone-800/80 pt-10 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:pt-12">
        <p className="max-w-xl text-sm leading-relaxed text-stone-300 sm:text-base">
          {section.footer}
        </p>
        <div className="flex w-full flex-col items-stretch sm:w-auto sm:items-end">
          <WhatsAppCta
            placement="sinais"
            label={section.cta}
            ariaLabel={`${section.cta}. Abre o WhatsApp da Central Vida Nova em nova aba.`}
            className="w-full shrink-0 justify-center !min-h-[3.25rem] sm:w-auto"
          />
          <p className="mt-2 text-center text-[0.6875rem] text-stone-500 sm:text-right sm:text-xs">
            {section.ctaMicrocopy}
          </p>
        </div>
      </div>
    </SectionContainer>
  );
}
