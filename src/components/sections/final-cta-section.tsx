import { SectionViewTracker } from "@/components/tracking/section-view-tracker";
import { Container } from "@/components/ui/container";
import { SectionBadge } from "@/components/ui/section-badge";
import { WhatsAppCta } from "@/components/ui/whatsapp-cta";
import { landingCopy } from "@/constants/copy";
import { site } from "@/constants/site";

export function FinalCTASection() {
  const { finalCta } = landingCopy;

  return (
    <section
      id={site.anchors.finalCta}
      aria-labelledby="final-cta-heading"
      className="scroll-mt-24 border-t border-stone-800/80 bg-gradient-to-b from-stone-950 via-stone-950 to-[#070605] py-12 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionViewTracker section="final_cta" elementId={site.anchors.finalCta} />
        <div className="relative overflow-hidden rounded-3xl border border-amber-900/30 bg-gradient-to-br from-amber-500/[0.09] via-stone-900/75 to-stone-950 px-5 py-10 shadow-[0_32px_72px_-36px_rgba(0,0,0,0.88)] ring-1 ring-amber-500/10 motion-safe:transition-shadow motion-safe:duration-500 hover:shadow-[0_36px_80px_-40px_rgba(245,158,11,0.12)] sm:px-10 sm:py-14 lg:px-16 lg:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-400/[0.09] blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"
          />
          <div className="relative min-w-0 max-w-2xl">
            <SectionBadge className="!mb-0 !text-[11px] !normal-case !tracking-[0.24em] text-amber-400/95 sm:!text-xs">
              {finalCta.eyebrow}
            </SectionBadge>
            <h2
              id="final-cta-heading"
              className="mt-5 text-balance text-[1.375rem] font-bold leading-tight tracking-tight text-stone-50 sm:mt-6 sm:text-[1.625rem] sm:leading-snug md:text-[1.875rem] lg:text-[2.25rem] lg:leading-relaxed"
            >
              {finalCta.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-200 sm:mt-6 sm:text-[1.0625rem] lg:text-lg">
              {finalCta.body}
            </p>
            <div className="mt-9 sm:mt-10">
              <WhatsAppCta
                placement="cta-final"
                label={finalCta.primary}
                ariaLabel={`${finalCta.primary}. Abre o WhatsApp da Central Vida Nova em nova aba.`}
                className="w-full max-w-full justify-center !min-h-[3.25rem] !text-base sm:w-auto"
              />
              <p className="mt-3 text-sm text-stone-400">{finalCta.primaryMicrocopy}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
