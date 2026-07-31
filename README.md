# Portfólio — Rodrigo Henrique

Site pessoal de portfólio, com a home dividida em quatro lâminas diagonais no
estilo da FromSoftware: **Games**, **Softwares**, **C#** e **C++**.

Os dados dos projetos vêm ao vivo da API do GitHub (linguagens, estrelas, último
push, README, releases). Jogos exportados em Unity WebGL rodam direto no site, e
executáveis publicados como release do GitHub viram botões de download.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · zero
dependências de animação — as lâminas, o grão de filme e as transições são CSS.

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
  role: "Solo",
  summary: "Uma frase que venda o projeto.",
  tags: ["Unity", "C#"],
  status: "wip",                 // released | wip | archived | study
  featured: true,                // aparece nos destaques da home
  cover: "/covers/meu-jogo.jpg", // opcional
  webgl: "meu-jogo",             // opcional, pasta em public/builds/
}
```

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
  app/
    page.tsx                 home — as quatro lâminas diagonais
    works/[category]/        listagem por seção
    projeto/[slug]/          página do projeto: README, downloads, WebGL
    sobre/                   sobre mim
    globals.css              design system: tokens, lâminas, animações
  components/
    HeroPanels.tsx           as lâminas diagonais
    ProjectCard.tsx          card de projeto
    UnityPlayer.tsx          player WebGL da Unity
    Reveal.tsx               animação de entrada no scroll
    SiteHeader.tsx / SiteFooter.tsx
  lib/
    content.ts               ← fonte da verdade: perfil, seções, projetos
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
