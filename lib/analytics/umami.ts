type AnalyticsEnvironment = {
  NODE_ENV?: string;
  CONTEXT?: string;
  UMAMI_WEBSITE_ID?: string;
};

/** `CONTEXT` é definido pela Netlify no build: production, deploy-preview ou branch-deploy. */
export function getUmamiWebsiteId({ NODE_ENV, CONTEXT, UMAMI_WEBSITE_ID }: AnalyticsEnvironment) {
  if (NODE_ENV !== 'production' || CONTEXT !== 'production') return undefined;
  const websiteId = UMAMI_WEBSITE_ID?.trim();
  if (!websiteId) throw new Error('UMAMI_WEBSITE_ID é obrigatória no ambiente de produção da Netlify.');
  return websiteId;
}

export function trackUmamiEvent(eventName: string) {
  if (typeof window !== 'undefined') window.umami?.track(eventName);
}

declare global {
  interface Window {
    umami?: { track: (eventName: string) => void };
  }
}
