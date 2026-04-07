import Image from "next/image";
import { SectionViewTracker } from "@/components/tracking/section-view-tracker";
import { InfoCard } from "@/components/ui/info-card";
import { SectionContainer } from "@/components/ui/section-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionImageFrame } from "@/components/ui/section-image-frame";
import { WhatsAppCta } from "@/components/ui/whatsapp-cta";
import { landingCopy } from "@/constants/copy";
import { landingImages } from "@/constants/images";

export function PositioningSection() {
  const { positioning } = landingCopy;

  return (
    <SectionContainer id={positioning.id} borderedTop>
      <SectionViewTracker section="positioning" elementId={positioning.id} />
      <InfoCard
        interactive={false}
        className="rounded-3xl border-stone-800/80 bg-gradient-to-br from-stone-900/40 via-stone-950 to-stone-950 p-7 shadow-[0_24px_56px_-28px_rgba(0,0,0,0.82)] sm:p-8 lg:p-10"
      >
        <div className="grid min-w-0 gap-8 lg:grid-cols-2 lg:items-center lg:gap-10 xl:gap-12">
          <div className="order-1 min-w-0 lg:order-2">
            <SectionHeading
              eyebrow={positioning.eyebrow}
              title={positioning.title}
            />
            <div className="mt-8 max-w-[42rem] space-y-4 text-base leading-relaxed text-stone-200 sm:mt-10 sm:space-y-5 sm:text-[1.0625rem]">
              {positioning.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-9 sm:mt-10">
              <WhatsAppCta
                placement="compromisso"
                label={positioning.cta}
                secondary
                ariaLabel={`${positioning.cta}. Abre o WhatsApp da Central Vida Nova em nova aba.`}
                className="w-full justify-center sm:w-auto"
              />
              <p className="mt-3 text-xs text-stone-400 sm:text-[0.8125rem]">
                {positioning.ctaMicrocopy}
              </p>
            </div>
          </div>
          <div className="order-2 min-w-0 lg:order-1">
            <SectionImageFrame
              overlay="medium"
              className="aspect-[4/3] w-full lg:aspect-[5/6] lg:max-h-[28rem]"
            >
              <Image
                src={landingImages.positioning.src}
                alt={landingImages.positioning.alt}
                fill
                sizes="(max-width: 1024px) calc(100vw - 2rem), 40vw"
                loading="lazy"
                quality={80}
                className="max-w-full object-cover object-center"
              />
            </SectionImageFrame>
          </div>
        </div>
      </InfoCard>
    </SectionContainer>
  );
}
