import { site } from "@/constants/site";

export function SkipLink() {
  return (
    <a
      href="#conteudo-principal"
      className="sr-only rounded-xl bg-amber-500 px-4 py-3 text-sm font-semibold text-stone-950 shadow-lg focus:fixed focus:left-[max(1rem,env(safe-area-inset-left,0px))] focus:top-[max(1rem,env(safe-area-inset-top,0px))] focus:z-[100] focus:inline-flex focus:h-auto focus:w-auto focus:overflow-visible focus:whitespace-normal focus:px-4 focus:py-3 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-amber-300"
    >
      Ir para o conteúdo principal
    </a>
  );
}
