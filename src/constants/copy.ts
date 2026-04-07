import { site } from "@/constants/site";

/** Texto único enviado em todos os links `wa.me` (sem origem de seção nem UTMs no corpo). */
export const WHATSAPP_LEAD_MESSAGE =
  "Olá. Encontrei a Central Vida Nova e preciso de orientação" as const;

/**
 * Copy da landing — Central Vida Nova. Conversão + institucional equilibrados.
 */

/** CTAs e microcopy padronizados (WhatsApp). */
const cta = {
  primary: "Falar com a Central agora",
  secondary: "Receber orientação imediata",
  microcopy: "Resposta priorizada no WhatsApp",
} as const;

export const landingCopy = {
  cta,
  brand: {
    shortName: site.brand.name,
    tagline: site.brand.tagline,
  },
  header: {
    cta: cta.primary,
    navAriaLabel: "Navegação da página",
    whatsappAriaLabel: `${cta.primary}. Abre o WhatsApp da ${site.brand.name} em nova aba.`,
  },
  hero: {
    id: site.anchors.top,
    microLabel:
      "Apoio familiar • orientação inicial • encaminhamento responsável",
    title: "Sua família precisa de direção — antes que a situação piore.",
    subtitle:
      "A Central Vida Nova orienta sua família pelo WhatsApp com escuta qualificada, clareza para decidir e encaminhamento responsável — sem pressão, sem promessas irreais.",
    definitionLine:
      "A Central Vida Nova é um serviço de apoio familiar para situações envolvendo álcool, drogas e crises emocionais.",
    conversionLine:
      "Você não precisa resolver isso sozinho — mas precisa agir com direção.",
    ctaHint: cta.microcopy,
    trustChips: ["Canal oficial", "Primeira mensagem sem custo"],
    ctas: {
      primary: cta.primary,
      secondary: cta.secondary,
      secondaryAriaLabel: `${cta.secondary}. Abre o WhatsApp da ${site.brand.name} em nova aba.`,
    },
    emergencyNote:
      "Risco imediato à vida ou surto perigoso: procure emergência local ou SAMU (192). Sofrimento emocional: CVV 188.",
  },
  confidenceStrip: {
    id: site.anchors.confidence,
    title: "O que o primeiro contato com a Central resolve",
    subtitle:
      "Em poucos minutos, você sai do improviso e entende qual é o próximo passo mais seguro para sua família.",
    trustLine:
      "Já ajudamos famílias a sair do improviso e tomar decisões com mais segurança.",
    items: [
      {
        title: "Orientação imediata",
        text: "Priorizamos retorno ágil no WhatsApp, com escuta acolhedora e linguagem clara para organizar a situação.",
      },
      {
        title: "Direção na decisão",
        text: "Você entende o cenário com mais clareza e quais decisões precisam ser tomadas — sem pressão ou confusão.",
      },
      {
        title: "Encaminhamento responsável",
        text: "Indicações alinhadas ao caso e ao nosso papel ético — incluindo, quando necessário, continuidade em ambientes estruturados e acompanhamento profissional adequado.",
      },
    ],
    closing:
      "O objetivo é simples: tirar a família do improviso e colocar a situação sob direção.",
  },
  whatsappLeadMessage: WHATSAPP_LEAD_MESSAGE,
  alertSigns: {
    section: {
      eyebrow: "Sinais de alerta",
      title:
        "Quando a casa perde o controle, esperar costuma piorar o cenário.",
      description:
        "Esses sinais indicam que a situação deixou de ser pontual — e precisa de direção.",
      footer:
        "Se isso já está acontecendo na sua casa, continuar sem direção tende a agravar o problema.",
      cta: cta.primary,
      ctaMicrocopy: cta.microcopy,
    },
    items: [
      { title: "Isolamento e mudança brusca de comportamento" },
      { title: "Uso frequente de álcool ou outras substâncias" },
      { title: "Crises, agressividade ou descontrole recorrente" },
      { title: "Família exausta sem saber como agir" },
      { title: "Recusa constante de ajuda ou de acompanhamento" },
      { title: "Ambiente tenso, urgência constante e sensação de perda de controle" },
    ],
  },
  howItWorks: {
    id: site.anchors.howItWorks,
    eyebrow: "Como funciona",
    title: "Como funciona — de forma simples e direta",
    description:
      "Você não precisa entender tudo agora. Basta dar o primeiro passo — nós organizamos o restante com você.",
    steps: [
      {
        step: "1",
        title: "Você relata a situação",
        body: "Conte o essencial: o que está acontecendo, há quanto tempo e qual decisão a família precisa tomar agora.",
      },
      {
        step: "2",
        title: "Triagem inicial acolhedora",
        body: "Organizamos as informações, avaliamos o nível de urgência e explicamos com clareza quais caminhos fazem sentido para o caso.",
      },
      {
        step: "3",
        title: "Encaminhamento alinhado",
        body: "Indicamos os próximos passos com responsabilidade — incluindo, quando necessário, continuidade em ambientes estruturados e acompanhamento profissional adequado.",
      },
    ],
    closingTagline:
      "Sem pressão. Com clareza. E com direção desde o primeiro contato.",
    blockCta: cta.primary,
    blockCtaMicrocopy: "Leva menos de 1 minuto para começar",
  },
  positioning: {
    id: site.anchors.positioning,
    eyebrow: "Nosso compromisso",
    title: "Confiança e acolhimento — com limites claros.",
    paragraphs: [
      "A Central Vida Nova existe para apoiar famílias em momentos críticos: escuta séria, orientação responsável e encaminhamento terapêutico quando fizer sentido para o caso.",
      "Atuamos com limites claros, respeitando o papel de cada etapa do cuidado: aqui você encontra direção para decidir; avaliação, tratamento e decisões clínicas permanecem com quem está legal e tecnicamente habilitado para isso.",
    ],
    cta: cta.secondary,
    ctaMicrocopy: cta.microcopy,
  },
  faq: {
    id: site.anchors.faq,
    eyebrow: "Dúvidas",
    title: "Transparência em poucas respostas.",
    description:
      "Antes de falar pelo WhatsApp, veja o que pode esperar deste primeiro contato.",
    items: [
      {
        q: "A Central Vida Nova substitui clínica ou tratamento?",
        a: "Não. Somos apoio inicial, orientação familiar e encaminhamento. Consulta, tratamento e conduta clínica ficam com profissionais e serviços habilitados.",
      },
      {
        q: "O retorno é rápido?",
        a: "Priorizamos resposta ágil no WhatsApp oficial. O tempo pode variar com a demanda; a comunicação é direta.",
      },
      {
        q: "Vocês avaliam ou diagnosticam o caso?",
        a: "Não fazemos diagnóstico nem prescrição. Quando necessário, orientamos a buscar o profissional adequado para avaliação formal.",
      },
      {
        q: "Preciso seguir o encaminhamento indicado?",
        a: "A indicação orienta o seu contexto; a decisão final é sua. Obrigatoriedade só entra em situações legais ou de saúde tratadas nos serviços competentes, fora do nosso escopo.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Próximo passo",
    title: "Se a situação já chegou até aqui, vale iniciar com direção.",
    body: "Envie uma mensagem agora e organize o próximo passo com segurança.",
    primary: cta.primary,
    primaryMicrocopy: cta.microcopy,
  },
  legal: {
    title: "Aviso legal",
    bullets: [
      "Este serviço não substitui avaliação médica, psicológica, psiquiátrica nem orientação jurídica especializada.",
      "Sem promessa de cura ou de resultado específico.",
      "Sem diagnóstico clínico ou prescrição por parte desta etapa de contato.",
      "Em risco imediato à vida ou integridade, procure emergência ou urgência da sua região.",
    ],
    footnote:
      "Políticas de privacidade, termos de uso e registros formais devem ser publicados conforme a operação e assessoria jurídica da Central Vida Nova.",
    copyrightSuffix: "apoio familiar e encaminhamento responsável.",
  },
  footer: {
    /** Texto institucional curto no rodapé */
    institutional:
      "Central Vida Nova é uma iniciativa de apoio inicial, orientação familiar e encaminhamento responsável em contextos envolvendo álcool, drogas ou crises emocionais.",
    cta: cta.primary,
    ctaAriaLabel: `${cta.primary}. Abre o WhatsApp da ${site.brand.name} em nova aba.`,
    ctaMicrocopy: cta.microcopy,
  },
} as const;
