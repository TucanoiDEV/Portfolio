# Portfólio — Rodrigo Henrique

Site pessoal de portfólio, com a home dividida em quatro lâminas diagonais no
estilo da FromSoftware: **Games**, **Softwares**, **C#** e **C++**.

Os dados dos projetos vêm ao vivo da API do GitHub (linguagens, estrelas, último
push, README, releases). Jogos exportados em Unity WebGL rodam direto no site, e
executáveis publicados como release do GitHub viram botões de download.

O site é trilíngue: **português**, **inglês** e **japonês**, com o idioma na URL.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · zero
dependências de animação — as lâminas, o grão de filme e as transições são CSS.
Nenhuma biblioteca de i18n: são ~200 linhas em `src/lib/`.

---

## Idiomas

| Idioma    | URL                     |
| --------- | ----------------------- |
| Português | `/works/games` (padrão) |
| English   | `/en/works/games`       |
| 日本語     | `/ja/works/games`       |

O português fica sem prefixo: `src/proxy.ts` reescreve `/qualquer-coisa` para
`/pt/qualquer-coisa` internamente, então a barra de endereços nunca ganha `/pt`
e cada página continua sendo uma rota estática por idioma. Quem digitar `/pt/...`
é redirecionado para a URL sem prefixo, para não existirem dois endereços com a
mesma página.

Nada olha o `Accept-Language` do navegador: o visitante sempre chega no idioma
que o link nomeou e troca de propósito, pelo seletor **PT · EN · 日本語** do
cabeçalho — que é um link de verdade para a mesma página no outro idioma,
preservando onde a pessoa estava.

Para mexer no texto:

- **Interface** (menus, botões, títulos de seção) →
  [`src/lib/dictionary.ts`](src/lib/dictionary.ts). O português é a forma: se uma
  chave existir lá e faltar em `en` ou `ja`, o build quebra.
- **Conteúdo** (bio, seções, projetos) → [`src/lib/content.ts`](src/lib/content.ts),
  onde cada campo é um `{ pt, en, ja }`.

O README de cada projeto vem do GitHub no idioma em que foi escrito — é um
arquivo só por repositório, então ele não acompanha a tradução da página.

---

## Rodando localmente

```bash
npm install
npm run dev          # http://localhost:3000
```

Outros comandos:

```bash
npm run build        # build de produção
npm start            # servir o build
npm run lint         # ESLint
```

### Variáveis de ambiente

Copie `.env.example` para `.env.local`:

| Variável               | Obrigatória | Para quê                                              |
| ---------------------- | ----------- | ----------------------------------------------------- |
| `GITHUB_TOKEN`         | Não\*       | Sobe o limite da API do GitHub de 60 para 5.000 req/h |
| `NEXT_PUBLIC_SITE_URL` | Não         | URL final, usada em metadados, sitemap e robots        |

\* Opcional em casa, **importante na Vercel**: lá o IP de saída é compartilhado
com muitos projetos e o limite anônimo de 60 requisições/hora estoura rápido.
Quando isso acontece o site não quebra — ele só deixa de mostrar as estatísticas
ao vivo e cai no conteúdo de `src/lib/content.ts`. Um token clássico sem nenhum
escopo já resolve, porque só lemos repositórios públicos.

---

## Adicionando um projeto

Tudo que o site apresenta está em [`src/lib/content.ts`](src/lib/content.ts).
Basta acrescentar uma entrada em `PROJECTS`:

```ts
{
  slug: "meu-jogo",              // vira /projeto/meu-jogo
  title: "Meu Jogo",
  repo: "TucanoiDEV/meu-jogo",   // null se não tiver repositório público
  categories: ["games", "csharp"], // pode aparecer em mais de uma lâmina
  year: "2026",
  engine: "Unity",
  role: { pt: "Solo", en: "Solo", ja: "個人開発" },
  summary: {
    pt: "Uma frase que venda o projeto.",
    en: "One line that sells the project.",
    ja: "プロジェクトを一文で。",
  },
  tags: ["Unity", "C#"],
  status: "wip",                 // released | wip | archived | study
  featured: true,                // aparece nos destaques da home
  cover: "/covers/meu-jogo.jpg", // opcional
  webgl: "meu-jogo",             // opcional, pasta em public/builds/
}
```

Todo texto que o visitante lê é um objeto `{ pt, en, ja }` — esquecer um idioma
é erro de compilação, não um parágrafo que volta ao português sem avisar.

Não é preciso mexer em mais nada: as páginas de categoria, o sitemap, os
"relacionados" e os contadores da home se atualizam sozinhos.

Repositório privado? Use `repo: null` e `private: true` — o projeto ganha página
e selo `PRIVADO`, sem tentar consultar a API.

### Capas

Coloque a imagem em `public/covers/` e aponte `cover`. Sem isso, o projeto usa a
arte da seção com recorte e tom próprios. Detalhes em
[`public/covers/README.md`](public/covers/README.md).

### Jogos jogáveis no navegador

Exporte em WebGL, jogue a pasta em `public/builds/<nome>/` e aponte `webgl`.
O passo a passo, incluindo a configuração de compressão da Unity, está em
[`public/builds/README.md`](public/builds/README.md).

### Executáveis para download

Publique como release no GitHub — nada de binário no repositório do site:

```bash
gh release create v1.0.0 ./MeuJogo-Windows.zip --title "v1.0.0" --notes "..."
```

A página do projeto lista os assets automaticamente, já separando Windows,
macOS, Linux e Android, com tamanho e número de downloads.

---

## Deploy na Vercel

```bash
npm i -g vercel
vercel            # preview
vercel --prod     # produção
```

Ou conecte o repositório em [vercel.com/new](https://vercel.com/new) — a Vercel
detecta Next.js sozinha, sem nenhuma configuração extra.

Depois de subir, defina em **Settings > Environment Variables**:

- `GITHUB_TOKEN`
- `NEXT_PUBLIC_SITE_URL` (ex.: `https://rodrigohenrique.vercel.app`)

As páginas usam ISR com revalidação de 1 hora: o site é servido estático e
busca dados novos do GitHub em segundo plano.

---

## Estrutura

```
src/
  proxy.ts                   põe toda requisição no segmento [lang]
  app/
    [lang]/
      layout.tsx             <html lang>, metadados e hreflang por idioma
      page.tsx               home — as quatro lâminas diagonais
      works/[category]/      listagem por seção
      projeto/[slug]/        página do projeto: README, downloads, WebGL
      sobre/                 sobre mim
      not-found.tsx          404 no idioma que o visitante estava lendo
      [...rest]/             qualquer URL desconhecida cai no 404 acima
    globals.css              design system: tokens, lâminas, animações
  components/
    HeroPanels.tsx           as lâminas diagonais
    LangSwitcher.tsx         PT · EN · 日本語 no cabeçalho
    ProjectCard.tsx          card de projeto
    UnityPlayer.tsx          player WebGL da Unity
    Reveal.tsx               animação de entrada no scroll
    SiteHeader.tsx / SiteFooter.tsx
  lib/
    content.ts               ← fonte da verdade: perfil, seções, projetos
    i18n.ts                  idiomas, prefixos de URL e helpers de tradução
    dictionary.ts            todo texto de interface, nos três idiomas
    github.ts                cliente da API do GitHub (tolerante a falhas)
    builds.ts                descoberta dos builds WebGL
public/
  art/                       arte-chave das quatro seções (SVG)
  covers/                    capas dos projetos
  builds/                    exportações WebGL da Unity
```

## Ajustes visuais rápidos

Quase toda a identidade está em variáveis no topo de
[`src/app/globals.css`](src/app/globals.css):

- `--panel-skew` — inclinação das lâminas (padrão `-11deg`)
- `--rail-overhang` — quanto as lâminas das pontas passam da tela
- `--header-h` — altura do cabeçalho
- paleta completa no bloco `@theme`

A cor de cada seção é o campo `accent` em `CATEGORIES`, dentro de
`src/lib/content.ts`.
