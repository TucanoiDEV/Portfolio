/**
 * Single source of truth for everything the site presents.
 *
 * Live data (stars, language, last push, README, release downloads) is pulled
 * from GitHub at request time — see `github.ts`. This file owns the things an
 * API cannot know: which rail a project belongs to, how it is pitched, and
 * which build the visitor can actually play.
 *
 * Anything a reader reads is a `Localized` value — the same field written once
 * per language ({ pt, en, ja }) and picked with `tr(value, lang)`. Keeping the
 * three versions side by side is deliberate: a project's pitch is edited as one
 * thought, and a missing translation is a type error rather than a paragraph
 * that silently falls back to Portuguese.
 *
 * To add a project: append an entry to PROJECTS. Nothing else needs to change.
 */

import type { Lang, Localized } from "./i18n";

export const GITHUB_USER = "TucanoiDEV";

export const PROFILE = {
  /**
   * The canonical, latin spelling. This is the identity — it signs the work,
   * so it is what goes into author and creator metadata in every language.
   */
  name: "Rodrigo Henrique",
  /**
   * The spelling the page shows. Japanese reads the name in katakana; the
   * middle dot is the standard separator between given and family name.
   */
  displayName: {
    pt: "Rodrigo Henrique",
    en: "Rodrigo Henrique",
    ja: "ホドリゴ・エンリケ",
  } satisfies Localized,
  handle: GITHUB_USER,
  email: "tucanogithub@gmail.com",
  role: {
    pt: "Game & Software Developer",
    en: "Game & Software Developer",
    ja: "ゲーム＆ソフトウェア開発者",
  } satisfies Localized,
  location: {
    pt: "Teresina, Piauí — Brasil",
    en: "Teresina, Piauí — Brazil",
    ja: "ブラジル ピアウイ州 テレジーナ",
  } satisfies Localized,
  languages: ["Português", "English", "日本語"],
  bio: {
    pt: "Desenvolvedor de jogos e software. Construo mundos em Unity e ferramentas que resolvem problemas reais — do jogo de terror que assombra uma ilha que nunca envelhece ao sistema de estoque que precisa fechar a conta no fim do dia.",
    en: "Game and software developer. I build worlds in Unity and tools that solve real problems — from the horror game haunting an island that never grows old to the inventory system that has to balance at the end of the day.",
    ja: "ゲームとソフトウェアの開発者です。Unity で世界をつくり、現実の問題を解く道具をつくっています。歳をとらない島に取り憑くホラーゲームから、一日の終わりに帳尻を合わせなければならない在庫管理システムまで。",
  } satisfies Localized,
  orgs: [
    {
      name: "By The Sword",
      handle: "By-The-Sword",
      note: {
        pt: "Estúdio de jogos — fundador",
        en: "Game studio — founder",
        ja: "ゲームスタジオ — 創業者",
      } satisfies Localized,
    },
    {
      name: "Prospecta AI",
      handle: "Prospecta-AI",
      note: {
        pt: "Automação comercial com IA — fundador",
        en: "AI sales automation — founder",
        ja: "AI による営業自動化 — 創業者",
      } satisfies Localized,
    },
  ],
};

export type CategoryId = "games" | "softwares" | "csharp" | "cpp";

export type Category = {
  id: CategoryId;
  index: string;
  /** A proper noun in every language — "Games", "C#" — so it is not localized. */
  label: string;
  labelJp: string;
  tagline: Localized;
  description: Localized;
  accent: string;
  art: string;
};

/** Order here is the order of the diagonal panels on the homepage. */
export const CATEGORIES: Category[] = [
  {
    id: "games",
    index: "01",
    label: "Games",
    labelJp: "ゲーム",
    tagline: {
      pt: "Mundos jogáveis",
      en: "Playable worlds",
      ja: "遊べる世界",
    },
    description: {
      pt: "Projetos completos de jogo, do protótipo à produção — todos construídos em Unity, sozinho ou pelo estúdio By The Sword.",
      en: "Complete game projects, from prototype to production — all built in Unity, solo or at the By The Sword studio.",
      ja: "プロトタイプから製品版までの完成したゲームプロジェクト。すべて Unity 製で、個人または By The Sword スタジオでの制作です。",
    },
    accent: "#d4462f",
    art: "/art/games.svg",
  },
  {
    id: "softwares",
    index: "02",
    label: "Softwares",
    labelJp: "ソフトウェア",
    tagline: {
      pt: "Ferramentas em produção",
      en: "Tools in production",
      ja: "稼働中のツール",
    },
    description: {
      pt: "Sistemas web, back-ends e automação com IA. Software que roda para alguém além de mim.",
      en: "Web systems, back-ends and AI automation. Software that runs for someone other than me.",
      ja: "Web システム、バックエンド、AI による自動化。自分以外の誰かのために動いているソフトウェアです。",
    },
    accent: "#2fb0c9",
    art: "/art/softwares.svg",
  },
  {
    id: "csharp",
    index: "03",
    label: "C#",
    labelJp: "シーシャープ",
    tagline: {
      pt: ".NET & Ferramentas",
      en: ".NET & Tools",
      ja: ".NET ＆ ツール",
    },
    description: {
      pt: "A linguagem por trás de quase todo o meu trabalho em Unity — gameplay, sistemas, editor tooling.",
      en: "The language behind almost all of my Unity work — gameplay, systems, editor tooling.",
      ja: "Unity での仕事のほぼすべてを支える言語 — ゲームプレイ、システム、エディタ拡張。",
    },
    accent: "#9a5cc6",
    art: "/art/github.svg",
  },
  {
    id: "cpp",
    index: "04",
    label: "C++",
    labelJp: "シープラプラ",
    tagline: {
      pt: "Perto do metal",
      en: "Close to the metal",
      ja: "低レイヤーへ",
    },
    description: {
      pt: "Onde eu aprendo gerenciamento de memória, ponteiros e arquitetura sem rede de segurança.",
      en: "Where I learn memory management, pointers and architecture with no safety net.",
      ja: "メモリ管理、ポインタ、そして安全網のない設計を学ぶ場所。",
    },
    accent: "#3d7fd6",
    art: "/art/404.svg",
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, Category>;

export type ProjectStatus = "released" | "wip" | "archived" | "study";

export type Project = {
  slug: string;
  title: string;
  /** "owner/name" on GitHub, or null for work that has no public repo. */
  repo: string | null;
  /** Private repos still get a page; they just render without live API data. */
  private?: boolean;
  categories: CategoryId[];
  year: string;
  engine: string;
  role: Localized;
  summary: Localized;
  /** Written in Portuguese; `tagLabel` translates the ones that need it. */
  tags: string[];
  status: ProjectStatus;
  featured?: boolean;
  /** Custom cover under /public. Falls back to the GitHub social card. */
  cover?: string;
  /**
   * Folder name under /public/builds/ holding a Unity WebGL export.
   * Set this and the project page gains a real, playable embed.
   */
  webgl?: string;
  /** Extra links beyond the repo and its GitHub releases. */
  links?: { label: Localized; href: string }[];
};

/** Roles that repeat across projects, so the wording stays identical. */
const ROLE = {
  solo: { pt: "Solo", en: "Solo", ja: "個人開発" } satisfies Localized,
  btsDev: {
    pt: "By The Sword — Desenvolvimento",
    en: "By The Sword — Development",
    ja: "By The Sword — 開発",
  } satisfies Localized,
  btsCode: {
    pt: "By The Sword — Programação",
    en: "By The Sword — Programming",
    ja: "By The Sword — プログラミング",
  } satisfies Localized,
};

export const PROJECTS: Project[] = [
  // ---------------------------------------------------------------- GAMES
  {
    slug: "neverland",
    title: "Neverland",
    repo: "TucanoiDEV/Neverland",
    categories: ["games"],
    year: "2026",
    engine: "Unity",
    role: {
      pt: "Game Design & Programação",
      en: "Game Design & Programming",
      ja: "ゲームデザイン＆プログラミング",
    },
    summary: {
      pt: "“All children grow up. Except one.” A premissa clássica de Peter Pan relida como ameaça: e se nunca crescer não fosse um presente, mas uma prisão?",
      en: "“All children grow up. Except one.” The classic Peter Pan premise read back as a threat: what if never growing up were not a gift, but a prison?",
      ja: "「All children grow up. Except one.」ピーターパンの古典的な前提を、脅威として読み直します。大人にならないことが贈り物ではなく、牢獄だったとしたら？",
    },
    tags: ["Unity", "C#", "Terror", "Narrativa"],
    status: "wip",
    featured: true,
  },
  {
    slug: "seven-gateways",
    title: "The 7 Gateways To Sin",
    repo: null,
    private: true,
    categories: ["games"],
    year: "2026",
    engine: "Unity",
    role: ROLE.solo,
    summary: {
      pt: "Projeto em desenvolvimento fechado. Repositório privado — detalhes em breve.",
      en: "A project in closed development. Private repository — details coming soon.",
      ja: "クローズド開発中のプロジェクト。リポジトリは非公開 — 詳細は近日公開。",
    },
    tags: ["Unity", "Em desenvolvimento"],
    status: "wip",
  },
  {
    slug: "peso-do-casco",
    title: "Peso do Casco",
    repo: "By-The-Sword/PesoDoCasco",
    private: true,
    categories: ["games"],
    year: "2025",
    engine: "Unity 6000.3",
    role: ROLE.btsDev,
    summary: {
      pt: "Projeto de jogo em Unity 6 desenvolvido no estúdio By The Sword, acompanhado de documento de game design próprio.",
      en: "A Unity 6 game project developed at the By The Sword studio, with a game design document of its own.",
      ja: "By The Sword スタジオで開発している Unity 6 のゲームプロジェクト。独自のゲームデザインドキュメントを伴います。",
    },
    tags: ["Unity", "C#", "By The Sword"],
    status: "wip",
    featured: true,
  },
  {
    slug: "8-slices-of-pie",
    title: "8 Slices of Pie",
    repo: "By-The-Sword/8-Slices-of-Pie",
    categories: ["games"],
    year: "2026",
    engine: "Unity",
    role: ROLE.btsDev,
    summary: {
      pt: "Projeto mais recente do estúdio By The Sword, em Unity. Produção no início — o repositório acabou de ser aberto.",
      en: "The newest project from the By The Sword studio, in Unity. Production has just begun — the repository was opened only recently.",
      ja: "By The Sword スタジオの最新プロジェクト（Unity）。制作は始まったばかりで、リポジトリも公開されたばかりです。",
    },
    tags: ["Unity", "C#", "By The Sword"],
    status: "wip",
  },
  {
    slug: "theadus-wonderland",
    title: "Theadus Wonderland",
    repo: "By-The-Sword/Theadus-Wonderland",
    private: true,
    categories: ["games"],
    year: "2025",
    engine: "Unity",
    role: ROLE.btsCode,
    summary: {
      pt: "Jogo de RPG em ambientação medieval, construído no estúdio By The Sword.",
      en: "A medieval-setting RPG built at the By The Sword studio.",
      ja: "中世を舞台にした RPG。By The Sword スタジオでの制作です。",
    },
    tags: ["Unity", "C#", "RPG", "Medieval"],
    status: "released",
  },
  {
    slug: "ruy-leite",
    title: "Ruy Leite",
    repo: "TucanoiDEV/RuyLeite-game",
    categories: ["games"],
    year: "2025",
    engine: "Unity",
    role: ROLE.solo,
    summary: {
      pt: "Projeto em Unity com trabalho pesado de shader — o repositório é dominado por ShaderLab.",
      en: "A Unity project with heavy shader work — the repository is dominated by ShaderLab.",
      ja: "シェーダー作業が中心の Unity プロジェクト。リポジトリの大半を ShaderLab が占めています。",
    },
    tags: ["Unity", "ShaderLab", "Shaders"],
    status: "released",
  },
  {
    slug: "frogger",
    title: "Frogger",
    repo: "TucanoiDEV/Frogger",
    categories: ["games"],
    year: "2026",
    engine: "Unity",
    role: ROLE.solo,
    summary: {
      pt: "Recriação do arcade clássico em Unity — timing, grid de movimento e colisão na medida exata do original.",
      en: "A Unity recreation of the arcade classic — timing, movement grid and collision matched to the original.",
      ja: "アーケードの名作を Unity で再現。タイミング、移動グリッド、当たり判定を原作どおりに合わせています。",
    },
    tags: ["Unity", "C#", "Arcade", "Remake"],
    status: "released",
  },

  // ------------------------------------------------------------ SOFTWARES
  // TODO: título, stack e descrição definitivos pendentes de confirmação.
  {
    slug: "estoque-et",
    title: "Estoque ET",
    repo: "TucanoiDEV/estoque_et",
    private: true,
    categories: ["softwares"],
    year: "2026",
    engine: "Web",
    role: ROLE.solo,
    summary: {
      pt: "Sistema de controle de estoque em desenvolvimento fechado. Repositório privado — ficha completa em breve.",
      en: "An inventory control system in closed development. Private repository — full write-up coming soon.",
      ja: "クローズド開発中の在庫管理システム。リポジトリは非公開 — 詳細は近日公開。",
    },
    tags: ["Web", "Estoque", "Privado"],
    status: "wip",
    featured: true,
  },
  {
    slug: "prospecta-sdr",
    title: "Prospecta SDR",
    repo: "Prospecta-AI/sdr-backend-jd",
    private: true,
    categories: ["softwares"],
    year: "2026",
    engine: "Python + FastAPI",
    role: {
      pt: "Prospecta AI — fundador",
      en: "Prospecta AI — founder",
      ja: "Prospecta AI — 創業者",
    },
    summary: {
      pt: "Plataforma de automação comercial com IA. Back-end em Python com migrações Alembic e empacotamento Docker, somado a um front-end dedicado. Ambos os repositórios são privados.",
      en: "An AI sales automation platform. A Python back-end with Alembic migrations and Docker packaging, plus a dedicated front-end. Both repositories are private.",
      ja: "AI による営業自動化プラットフォーム。Alembic のマイグレーションと Docker パッケージングを備えた Python バックエンドに、専用のフロントエンドを組み合わせています。どちらのリポジトリも非公開です。",
    },
    tags: ["Python", "FastAPI", "Docker", "IA", "Alembic"],
    status: "wip",
    featured: true,
  },

  // --------------------------------------------------- C# / C++ (vazias)
  // As frentes 03 e 04 existem na home mas ainda não têm projeto atribuído.
  // Para preenchê-las, basta acrescentar "csharp" ou "cpp" ao `categories`
  // de um projeto acima — ou criar entradas novas aqui.
];

export const PROJECT_MAP = Object.fromEntries(
  PROJECTS.map((p) => [p.slug, p]),
) as Record<string, Project>;

export function projectsByCategory(id: CategoryId): Project[] {
  const rank: Record<ProjectStatus, number> = {
    released: 0,
    wip: 1,
    study: 2,
    archived: 3,
  };
  return PROJECTS.filter((p) => p.categories.includes(id)).sort((a, b) => {
    if (!!b.featured !== !!a.featured) return b.featured ? 1 : -1;
    if (rank[a.status] !== rank[b.status]) return rank[a.status] - rank[b.status];
    return b.year.localeCompare(a.year);
  });
}

export function categoryCount(id: CategoryId): number {
  return PROJECTS.filter((p) => p.categories.includes(id)).length;
}

export const STATUS_LABEL: Record<ProjectStatus, Localized> = {
  released: { pt: "Lançado", en: "Released", ja: "リリース済" },
  wip: { pt: "Em desenvolvimento", en: "In development", ja: "開発中" },
  archived: { pt: "Arquivado", en: "Archived", ja: "アーカイブ" },
  study: { pt: "Estudo", en: "Study", ja: "習作" },
};

/**
 * Tags are written once, in Portuguese, and repeat across projects — so they
 * are translated here by lookup instead of three-way in every entry. A tag with
 * no entry is a technology name (Unity, FastAPI, Docker) and reads the same in
 * all three languages, so it passes straight through.
 */
const TAG_LABEL: Record<string, Localized> = {
  Terror: { pt: "Terror", en: "Horror", ja: "ホラー" },
  Narrativa: { pt: "Narrativa", en: "Narrative", ja: "ナラティブ" },
  "Em desenvolvimento": {
    pt: "Em desenvolvimento",
    en: "In development",
    ja: "開発中",
  },
  Medieval: { pt: "Medieval", en: "Medieval", ja: "中世" },
  Shaders: { pt: "Shaders", en: "Shaders", ja: "シェーダー" },
  Arcade: { pt: "Arcade", en: "Arcade", ja: "アーケード" },
  Remake: { pt: "Remake", en: "Remake", ja: "リメイク" },
  Estoque: { pt: "Estoque", en: "Inventory", ja: "在庫管理" },
  Privado: { pt: "Privado", en: "Private", ja: "非公開" },
  IA: { pt: "IA", en: "AI", ja: "AI" },
};

export function tagLabel(tag: string, lang: Lang): string {
  return TAG_LABEL[tag]?.[lang] ?? tag;
}
