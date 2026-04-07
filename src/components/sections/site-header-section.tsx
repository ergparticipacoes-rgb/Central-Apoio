import { Container } from "@/components/ui/container";
import { WhatsAppCta } from "@/components/ui/whatsapp-cta";
import { landingCopy } from "@/constants/copy";
import { headerNav } from "@/constants/navigation";
import { site } from "@/constants/site";

export function SiteHeaderSection() {
  const { brand, header } = landingCopy;
  const brandWords = brand.shortName.split(" ");
  const brandFirst = brandWords[0] ?? "";
  const brandRest = brandWords.slice(1).join(" ");

  return (
    <header className="sticky top-0 z-50 min-w-0 border-b border-stone-800/70 bg-stone-950/85 backdrop-blur-xl backdrop-saturate-150 pt-[env(safe-area-inset-top,0px)]">
      <Container className="flex h-16 min-w-0 items-center justify-between gap-2 sm:gap-4 sm:h-[4.25rem]">
        <a
          href={`#${site.anchors.top}`}
          className="group flex min-w-0 flex-1 flex-col leading-tight transition duration-300 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          aria-label={`${brand.shortName}, ${brand.tagline}. Ir ao início da página`}
        >
          <span className="min-w-0 truncate text-base font-bold leading-tight tracking-wide transition duration-300 sm:whitespace-nowrap sm:text-xl lg:text-2xl">
            <span className="text-white transition duration-300 group-hover:text-stone-50">
              {brandFirst}
              {brandRest ? "\u00A0" : null}
            </span>
            {brandRest ? (
              <span className="text-[#D9B98E] transition duration-300 group-hover:brightness-110">
                {brandRest}
              </span>
            ) : null}
          </span>
          <span className="line-clamp-2 text-[10px] font-medium uppercase tracking-[0.18em] text-stone-500 sm:line-clamp-none sm:text-[11px]">
            {brand.tagline}
          </span>
        </a>
        <nav
          aria-label={header.navAriaLabel}
          className="hidden items-center gap-7 lg:flex"
        >
          {headerNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-stone-400 transition duration-200 hover:text-amber-200/95"
              aria-label={`Ir para: ${item.label}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <WhatsAppCta
          placement="menu"
          label={header.cta}
          ariaLabel={header.whatsappAriaLabel}
          className="max-w-[min(12.5rem,42%)] !min-h-11 min-w-0 shrink-0 !px-2 !py-2 !text-[0.6875rem] !leading-tight sm:!max-w-none sm:!min-h-[3.25rem] sm:!px-4 sm:!text-sm"
        />
      </Container>
    </header>
  );
}
