import { expect, test, type APIRequestContext } from '@playwright/test';

// T-402: os 3 casos da spec 007 para `/`.
async function redirectOf(request: APIRequestContext, headers: Record<string, string>) {
  const response = await request.get('/', { headers, maxRedirects: 0 });
  expect(response.status()).toBe(307);
  return new URL(response.headers()['location'] ?? '', 'http://x').pathname;
}

test('1. cookie NEXT_LOCALE vence o browser', async ({ request }) => {
  expect(await redirectOf(request, { cookie: 'NEXT_LOCALE=en', 'accept-language': 'pt-BR' })).toBe('/en');
});

test('2. Accept-Language: português → /pt, outro → /en', async ({ request }) => {
  expect(await redirectOf(request, { 'accept-language': 'pt-BR,pt;q=0.9' })).toBe('/pt');
  expect(await redirectOf(request, { 'accept-language': 'de-DE,de;q=0.9' })).toBe('/en');
});

test('3. sem sinal → /pt', async ({ request }) => {
  expect(await redirectOf(request, { 'accept-language': '' })).toBe('/pt');
});

test('nenhuma outra rota redireciona por idioma ou IP', async ({ request }) => {
  for (const path of ['/pt', '/en']) {
    const response = await request.get(path, {
      headers: { cookie: 'NEXT_LOCALE=en', 'accept-language': 'de' },
      maxRedirects: 0,
    });
    expect(response.status(), path).toBe(200);
  }
});

test('o redirect de / mantém a query string', async ({ request }) => {
  const response = await request.get('/?utm_source=x', { headers: { 'accept-language': 'en' }, maxRedirects: 0 });
  expect(new URL(response.headers()['location'] ?? '', 'http://x').search).toBe('?utm_source=x');
});
