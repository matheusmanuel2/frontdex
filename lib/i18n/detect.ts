import { isLocale, routing, type AppLocale } from './routing';

type Signals = {
  cookie?: string | null;
  acceptLanguage?: string | null;
};

/** Primeiro idioma do Accept-Language por ordem de qualidade (q). */
function preferredLanguage(header: string): string | undefined {
  return header
    .split(',')
    .map((part, index) => {
      const [tag = '', ...params] = part.trim().split(';');
      const q = params.map((param) => param.trim()).find((param) => param.startsWith('q='));
      return { tag: tag.toLowerCase(), q: q ? Number(q.slice(2)) : 1, index };
    })
    .filter((entry) => entry.tag && entry.tag !== '*' && entry.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index)[0]?.tag;
}

/**
 * Escolhe o idioma de `/` (spec 007), por esta ordem:
 * 1. cookie NEXT_LOCALE; 2. Accept-Language (português → pt, outro → en);
 * 3. sem sinal → pt.
 */
export function detectLocale({ cookie, acceptLanguage }: Signals): AppLocale {
  if (cookie && isLocale(cookie)) return cookie;

  const language = acceptLanguage ? preferredLanguage(acceptLanguage) : undefined;
  if (language) return language === 'pt' || language.startsWith('pt-') ? 'pt' : 'en';

  return routing.defaultLocale;
}
