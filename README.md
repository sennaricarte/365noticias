# 365 Notícias

Portal brasileiro de notícias diárias (Astro + Cloudflare Workers). Domínio canônico: https://365noticias.com.br

Recorte editorial: Brasil, economia do dia a dia, negócios, tecnologia, cidades,
saúde/educação, esporte/cultura. Regras completas em `/politica-editorial/`
(fonte: `src/pages/politica-editorial.md`).

## Rodar localmente

```bash
npm install
npm run dev     # desenvolvimento
npm run build   # build de produção em dist/
npm run preview # prévia do build
```

## Publicar uma matéria

1. Crie `src/content/noticias/<slug-da-materia>.md` (o nome do arquivo vira a URL
   `/noticias/<slug-da-materia>/`).
2. Preencha o frontmatter (veja os modelos abaixo) e escreva o texto em Markdown.
3. `draft: true` mantém fora do site; `draft: false` publica no próximo deploy.
4. Commit + push na `main` → Cloudflare publica (Workers Builds conectado ao GitHub).

### Frontmatter

| Campo | Obrigatório | Notas |
|---|---|---|
| `title` | sim | Promete só o que o texto entrega |
| `description` | sim | 1–2 frases; home, Google e redes |
| `editoria` | sim | `brasil`, `economia`, `negocios`, `tecnologia`, `cidades`, `saude-educacao`, `esporte-cultura` |
| `author` | não | Slug em `src/lib/site.ts` (`AUTORES`); padrão `redacao` |
| `publishedAt` | sim | ISO com fuso, ex. `2026-12-23T08:00:00-03:00` |
| `updatedAt` | não | Preencher ao atualizar/corrigir a matéria |
| `image` / `imageCredit` | não | Foto com crédito sempre |
| `sourceName` / `sourceUrl` | não | Fonte primária da apuração |
| `tags` | não | Lista de strings |
| `sponsored` | não | `true` exibe aviso de conteúdo de parceiro |
| `draft` | não | `true` não publica |

### Matérias de exemplo (substituir)

- `365-noticias-entra-no-ar.md` — matéria institucional de lançamento (publicada).
- `modelo-materia-editorial.md` — modelo de matéria jornalística (`draft: true`).
- `modelo-materia-parceiro.md` — modelo de conteúdo de parceiro (`draft: true`).

## Rotina editorial (resumo)

1. **Manhã:** levantamento de pautas em fontes oficiais/agências; seleção de 5–8.
2. **Redação e revisão:** texto original, conferência de fato/número/nome/foto/crédito,
   aprovação do editor antes de publicar.
3. **Publicação espaçada** ao longo do dia (lotes manhã/tarde/noite).
4. **Atualização/correção** na mesma URL, com `updatedAt` e nota de correção no texto.
5. **Fechamento:** conferência do publicado e pautas do dia seguinte.

**Tamanhos (SEO):** factual do dia 350–600 palavras (mínimo 250); guia de
serviço/atemporal 800–1.500 palavras, 2–3x por semana, linkado às matérias
relacionadas (mapa em `CLUSTERS.md`). Foto ilustrativa do Wikimedia Commons com licença conferida
(domínio público/CC0/CC BY/CC BY-SA) e crédito visível.

## Estrutura

- `src/content/noticias/` — matérias (content collection com schema validado)
- `src/pages/` — home, `/editoria/[slug]/`, `/noticias/[slug]/`, `/autor/[slug]/`,
  institucionais, `rss.xml`, `news-sitemap.xml`, 404
- `src/lib/site.ts` — nome, editorias e autores do portal
- `public/robots.txt` — aponta `sitemap-index.xml` e `news-sitemap.xml`

## Medição (inativa)

Estrutura pronta, sem nenhum ID: defina `PUBLIC_GTM_ID` no ambiente (Cloudflare: Settings > Variables, ou .env local) para
ativar. O GTM só carrega **após o consentimento** no banner LGPD
(`src/components/ConsentBanner.astro`). Sem a variável, nada carrega e o banner
nem aparece.

## Pendências de lançamento

- [ ] Registrar o domínio 365noticias.com.br e apontar o DNS
- [x] Domínio registrado no Registro.br (23/12/2026)
- [ ] Adicionar o domínio à Cloudflare e trocar os nameservers no Registro.br
- [ ] Conectar o repositório em Workers & Pages (build: npm run build · deploy: npx wrangler deploy) e vincular o domínio 365noticias.com.br + www
- [ ] Dados institucionais reais (responsável, contato da redação) em Sobre/Contato
- [ ] Autores reais em `src/lib/site.ts` (hoje: Redação 365 Notícias)
- [ ] `PUBLIC_GTM_ID` quando a medição for ativada
- [ ] Google Search Console + Google News (sitemap de notícias já gerado)

## Deploy na Cloudflare (Workers)

O site é estático (`dist/`) e roda como Cloudflare Worker com static assets
(`wrangler.jsonc` na raiz).

**Primeira vez:**
1. Cloudflare Dashboard → **Add a site** → `365noticias.com.br` (plano Free).
2. No Registro.br, trocar os servidores DNS pelos nameservers que a Cloudflare indicar.
3. Workers & Pages → **Create** → **Import a repository** → `sennaricarte/365noticias`.
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
4. No Worker criado → **Settings → Domains & Routes** → adicionar `365noticias.com.br` e `www.365noticias.com.br`.
5. SSL/TLS → modo **Full (strict)**; ativar **Always Use HTTPS**.

**Deploy manual (alternativa):** `npm run deploy` (exige `npx wrangler login` antes).

Variáveis de ambiente (ex.: `PUBLIC_GTM_ID`) ficam em Settings → Variables do
Worker — atenção: variável `PUBLIC_*` do Astro é lida **no build**, então
alterar exige novo deploy.
