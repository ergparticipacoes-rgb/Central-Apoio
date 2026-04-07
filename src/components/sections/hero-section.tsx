import Image from "next/image";
import { SectionViewTracker } from "@/components/tracking/section-view-tracker";
import { Container } from "@/components/ui/container";
import { SectionImageFrame } from "@/components/ui/section-image-frame";
import { WhatsAppCta } from "@/components/ui/whatsapp-cta";
import { landingCopy } from "@/constants/copy";
import { landingImages } from "@/constants/images";

export function HeroSection() {
  const { hero } = landingCopy;

  return (
    <section
      id={hero.id}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-stone-800/60 bg-stone-950 pt-7 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-[4.5rem]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_-20%,rgba(245,158,11,0.14),transparent_58%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/4 h-72 w-72 rounded-full bg-amber-500/[0.07] blur-3xl sm:right-0 sm:h-80 sm:w-80"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/4 h-px w-1/2 bg-gradient-to-r from-transparent via-amber-500/25 to-transparent"
      />
      <Container className="relative grid min-w-0 gap-9 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:items-center lg:gap-14 xl:grid-cols-[minmax(0,1fr)_minmax(0,31rem)] xl:gap-16">
        <div className="flex min-w-0 flex-col lg:col-start-1 lg:row-start-1">
          <SectionViewTracker section="hero" elementId={hero.id} />

          <p className="max-w-xl text-xs font-medium leading-snug text-stone-400 sm:text-sm sm:leading-relaxed">
            {hero.microLabel}
          </p>

          <h1
            id="hero-heading"
            className="mt-3 max-w-[min(100%,22rem)] text-balance break-words text-[1.75rem] font-bold leading-[1.12] tracking-tight text-stone-50 sm:mt-4 sm:max-w-[min(100%,26rem)] sm:text-[2rem] sm:leading-[1.1] md:max-w-2xl md:text-[2.375rem] md:leading-[1.08] lg:mt-5 lg:max-w-xl lg:text-[2.75rem] xl:max-w-2xl xl:text-[3rem] 2xl:text-[3.5rem] 2xl:leading-[1.06]"
          >
            {hero.title}
          </h1>

          <p className="mt-3 max-w-[42rem] break-words text-base leading-relaxed text-stone-200 sm:mt-4 sm:text-[1.0625rem] lg:mt-5 lg:text-lg lg:leading-relaxed">
            {hero.subtitle}
          </p>

          <p className="mt-4 max-w-[40rem] break-words text-base font-medium leading-snug text-stone-100 sm:mt-5 lg:text-[1.0625rem] lg:leading-relaxed">
            {hero.definitionLine}
          </p>

          <p className="mt-4 max-w-[40rem] break-words border-l-[3px] border-amber-500/50 bg-amber-500/[0.06] py-2 pl-3.5 text-sm font-semibold leading-relaxed text-amber-50 sm:mt-5 sm:pl-4 sm:text-base">
            {hero.conversionLine}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-stretch sm:gap-3.5">
            <WhatsAppCta
              placement="hero"
              label={hero.ctas.primary}
              ariaLabel={`${hero.ctas.primary}. Abre o WhatsApp da Central Vida Nova em nova aba.`}
              className="w-full justify-center shadow-[0_14px_36px_-12px_rgba(245,158,11,0.4)] sm:w-auto sm:shrink-0"
            />
            <WhatsAppCta
              placement="hero-secundario"
              secondary
              label={hero.ctas.secondary}
              ariaLabel={hero.ctas.secondaryAriaLabel}
              className="w-full justify-center sm:w-auto"
            />
          </div>

          <p className="mt-3 text-center text-xs leading-snug text-stone-400 sm:text-left sm:text-[0.8125rem] sm:text-stone-400">
            {hero.ctaHint}
          </p>

          <ul
            className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:mt-4 sm:justify-start sm:gap-2.5"
            aria-label="Informações sobre o canal de contato"
          >
            {hero.trustChips.map((label) => (
              <li key={label}>
                <span className="inline-block rounded-full border border-stone-700/70 bg-stone-900/50 px-2.5 py-1 text-xs font-medium text-stone-400 sm:px-3 sm:py-1.5">
                  {label}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-[42rem] border-t border-stone-800/80 pt-4 text-xs leading-relaxed text-stone-500 sm:mt-8 sm:pt-5 sm:text-[0.8125rem] sm:text-stone-500">
            {hero.emergencyNote}
          </p>
        </div>

        <div className="mx-auto w-full min-w-0 max-w-md lg:col-start-2 lg:row-start-1 lg:mx-0 lg:max-w-none">
          <SectionImageFrame
            overlay="medium"
            className="aspect-[4/5] max-h-[min(88vw,22rem)] shadow-[0_28px_64px_-32px_rgba(0,0,0,0.75)] sm:max-h-[min(85vw,26rem)] lg:aspect-[3/4] lg:max-h-[min(80vh,34rem)] xl:max-h-[min(86vh,36rem)]"
          >
            <Image
              src={landingImages.hero.src}
              alt={landingImages.hero.alt}
              fill
              sizes="(max-width: 1024px) calc(100vw - 2rem), 36vw"
              priority
              quality={80}
              className="max-w-full object-cover object-[center_30%]"
            />
          </SectionImageFrame>
        </div>
      </Container>
    </section>
  );
}
