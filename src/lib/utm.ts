/**
 * Captura e persistência leve de parâmetros UTM para atribuição de campanha.
 * Uso apenas no cliente (localStorage / window.location).
 */

export type UtmParams = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
};

/** Chave versionada para não colidir com outros projetos no mesmo domínio */
export const UTM_STORAGE_KEY = "central_vida_nova_utm_v1";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

/** Extrai UTMs de uma query string (com ou sem `?`). */
export function parseUtmFromSearch(search: string): Partial<UtmParams> {
  const raw = search.startsWith("?") ? search.slice(1) : search;
  if (!raw) return {};
  const params = new URLSearchParams(raw);
  const out: Partial<UtmParams> = {};
  for (const key of UTM_KEYS) {
    const v = params.get(key);
    if (v != null && v !== "") {
      out[key] = v.trim();
    }
  }
  return out;
}

/** Lê UTMs da URL atual (cliente). */
export function getUtmFromCurrentUrl(): Partial<UtmParams> {
  if (!isBrowser()) return {};
  return parseUtmFromSearch(window.location.search);
}

/** Retorna objeto apenas com chaves definidas (para payload limpo). */
export function normalizeUtm(params: Partial<UtmParams>): UtmParams {
  const out: UtmParams = {};
  if (params.utm_source) out.utm_source = params.utm_source;
  if (params.utm_medium) out.utm_medium = params.utm_medium;
  if (params.utm_campaign) out.utm_campaign = params.utm_campaign;
  if (params.utm_content) out.utm_content = params.utm_content;
  if (params.utm_term) out.utm_term = params.utm_term;
  return out;
}

/** Verifica se há algum UTM preenchido. */
export function hasAnyUtm(params: Partial<UtmParams>): boolean {
  return UTM_KEYS.some((k) => {
    const v = params[k];
    return typeof v === "string" && v.length > 0;
  });
}

/** Lê UTMs persistidos no localStorage. */
export function getPersistedUtm(): UtmParams | null {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return null;
    return normalizeUtm(parsed as Partial<UtmParams>);
  } catch {
    return null;
  }
}

/** Salva UTMs no localStorage (substitui o objeto anterior se houver novos na URL). */
export function persistUtm(params: UtmParams): void {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(params));
  } catch {
    /* quota / modo privado */
  }
}

/**
 * Mescla UTMs da URL com os já salvos: valores da URL têm prioridade.
 * Persiste quando a URL traz pelo menos um UTM.
 * Retorna o snapshot atual para uso imediato (memória efêmera + storage).
 */
export function captureAndPersistUtmFromUrl(): UtmParams {
  if (!isBrowser()) return {};

  const fromUrl = normalizeUtm(getUtmFromCurrentUrl());
  const stored = getPersistedUtm() ?? {};

  const merged: UtmParams = { ...stored, ...fromUrl };

  if (hasAnyUtm(fromUrl)) {
    persistUtm(merged);
  }

  return merged;
}

/** Snapshot para anexar em eventos (lead / clique). */
export function getUtmSnapshotForEvent(): UtmParams {
  if (!isBrowser()) return {};
  const fromUrl = normalizeUtm(getUtmFromCurrentUrl());
  const stored = getPersistedUtm() ?? {};
  return { ...stored, ...fromUrl };
}
