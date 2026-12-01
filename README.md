# FrontDex

**A internet front-end, indexada.** Menos busca. Mais construção.

Índice open-source e curado de recursos front-end: ferramentas, bibliotecas, cursos, inspiração e comunidades. Cada recurso tem uma linha que explica por que vale o seu tempo.

Feito em Angola. Aberto ao mundo.

> Estado: fase 0 (fundação). As specs em `specs/` estão aprovadas. O site está em construção.

## Contribuir

Cada recurso é um ficheiro YAML em `data/resources/`. Duas formas:

1. **Sem Git:** abra um issue com o formulário "Adicionar recurso". Um bot cria o PR por você.
2. **Com Git:** crie `data/resources/<slug>.yaml` seguindo `specs/001-data-schema.md` e abra um PR.

Leia o [CONTRIBUTING.md](CONTRIBUTING.md) antes.

## Desenvolvimento local

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Publicação na Netlify

- **Previews:** com o repositório ligado à Netlify, cada PR recebe um deploy preview.
- **Produção:** um merge na `main` não publica (ver `ignore` em `netlify.toml`), para controlar o que vai para o ar e poupar minutos de build. Para publicar, vá a **Actions → Publicar → Run workflow** e escolha a `main`.
- **Secrets do GitHub:** `NETLIFY_AUTH_TOKEN`, `NETLIFY_SITE_ID` e `INDEXNOW_KEY`.
- **Variáveis da Netlify:** `UMAMI_WEBSITE_ID` (obrigatória em produção), `INDEXNOW_KEY`, `GOOGLE_SITE_VERIFICATION` e `BING_SITE_VERIFICATION`. Estes valores aparecem no site publicado. Não os marque como secretos na Netlify, para a deteção de segredos não bloquear o build.

## Dados abertos

O índice completo é público e gerado a cada build a partir dos YAML, sob CC BY 4.0:

- [`/api/resources.json`](https://frontdex.dev/api/resources.json): JSON com todos os recursos publicados.
- [`/llms.txt`](https://frontdex.dev/llms.txt) e [`/llms-full.txt`](https://frontdex.dev/llms-full.txt): resumo e índice completo em Markdown, para agentes e assistentes de IA.

## Para quem vai construir

- Comece por [`CLAUDE.md`](CLAUDE.md), [`specs/000-constitution.md`](specs/000-constitution.md) e [`docs/architecture.md`](docs/architecture.md).
- Próximos passos: [`docs/next-steps.md`](docs/next-steps.md).
- A origem canônica é configurada em `SITE_URL`; por enquanto, o valor padrão é `https://frontdex.dev`.
- O Umami só carrega em produção na Netlify; configure `UMAMI_WEBSITE_ID` como variável do contexto Production.
- SEO e indexação ([spec 009](specs/009-seo-geo.md)): `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` e `INDEXNOW_KEY` na Netlify (Production); `INDEXNOW_KEY` também como secret do GitHub. `pnpm check:seo` corre depois do build.

---

**FrontDex** is an open-source, curated index of front-end resources, each with one line on why it's worth your time. Portuguese (pt-BR) and English. Built in Angola, open to the world.

Código: MIT · Dados: CC BY 4.0
