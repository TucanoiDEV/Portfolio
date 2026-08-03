/**
 * Single source of truth for everything the site presents.
 *
 * Live data (stars, language, last push, README, release downloads) is pulled
 * from GitHub at request time — see `github.ts`. This file owns the things an
 * API cannot know: which rail a project belongs to, how it is pitched, and
 * which build the visitor can actually play.
 *
 * To add a project: append an entry to PROJECTS. Nothing else needs to change.
 */

export const GITHUB_USER = "TucanoiDEV";

export const PROFILE = {
  name: "Rodrigo Henrique",
  handle: GITHUB_USER,
  role: "Game & Software Developer",
  location: "Teresina, Piauí — Brasil",
  languages: ["Português", "English", "日本語"],
  bio: "Desenvolvedor de jogos e software. Construo mundos em Unity e ferramentas que resolvem problemas reais — do jogo de terror que assombra uma ilha que nunca envelhece ao sistema de estoque que precisa fechar a conta no fim do dia.",
  orgs: [
    {
      name: "By The Sword",
      handle: "By-The-Sword",
      note: "Estúdio de jogos — fundador",
    },
    {
      name: "Prospecta AI",
      handle: "Prospecta-AI",
      note: "Automação comercial com IA — fundador",
    },
  ],
} as const;

export type CategoryId = "games" | "softwares" | "csharp" | "cpp";

export type Category = {
  id: CategoryId;
  index: string;
  label: string;
  labelJp: string;
  tagline: string;
  description: string;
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
    tagline: "Mundos jogáveis",
    description:
      "Projetos completos de jogo, do protótipo à produção — todos construídos em Unity, sozinho ou pelo estúdio By The Sword.",
    accent: "#d4462f",
    art: "/art/games.svg",
  },
  {
    id: "softwares",
    index: "02",
    label: "Softwares",
    labelJp: "ソフトウェア",
    tagline: "Ferramentas em produção",
    description:
      "Sistemas web, back-ends e automação com IA. Software que roda para alguém além de mim.",
    accent: "#2fb0c9",
    art: "/art/softwares.svg",
  },
  {
    id: "csharp",
    index: "03",
    label: "C#",
    labelJp: "シーシャープ",
    tagline: "Unity & .NET",
    description:
      "A linguagem por trás de quase todo o meu trabalho em Unity — gameplay, sistemas, editor tooling.",
    accent: "#9a5cc6",
    art: "/art/csharp.svg",
  },
  {
    id: "cpp",
    index: "04",
    label: "C++",
    labelJp: "シープラプラ",
    tagline: "Perto do metal",
    description:
      "Onde eu aprendo gerenciamento de memória, ponteiros e arquitetura sem rede de segurança.",
    accent: "#3d7fd6",
    art: "/art/cpp.svg",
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
  role: string;
  summary: string;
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
  links?: { label: string; href: string }[];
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
    role: "Game Design & Programação",
    summary:
      "“All children grow up. Except one.” A premissa clássica de Peter Pan relida como ameaça: e se nunca crescer não fosse um presente, mas uma prisão?",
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
    role: "Solo",
    summary:
      "Projeto em desenvolvimento fechado. Repositório privado — detalhes em breve.",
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
    role: "By The Sword — Desenvolvimento",
    summary:
      "Projeto de jogo em Unity 6 desenvolvido no estúdio By The Sword, acompanhado de documento de game design próprio.",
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
    role: "By The Sword — Desenvolvimento",
    summary:
      "Projeto mais recente do estúdio By The Sword, em Unity. Produção no início — o repositório acabou de ser aberto.",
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
    role: "By The Sword — Programação",
    summary:
      "Jogo de RPG em ambientação medieval, construído no estúdio By The Sword.",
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
    role: "Solo",
    summary:
      "Projeto em Unity com trabalho pesado de shader — o repositório é dominado por ShaderLab.",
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
    role: "Solo",
    summary:
      "Recriação do arcade clássico em Unity — timing, grid de movimento e colisão na medida exata do original.",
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
    role: "Solo",
    summary:
      "Sistema de controle de estoque em desenvolvimento fechado. Repositório privado — ficha completa em breve.",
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
    role: "Prospecta AI — fundador",
    summary:
      "Plataforma de automação comercial com IA. Back-end em Python com migrações Alembic e empacotamento Docker, somado a um front-end dedicado. Ambos os repositórios são privados.",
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

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  released: "Lançado",
  wip: "Em desenvolvimento",
  archived: "Arquivado",
  study: "Estudo",
};
