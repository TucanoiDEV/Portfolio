/**
 * Every string the interface says, in the three languages.
 *
 * What belongs here is the site's own chrome — labels, headings, buttons, the
 * prose that is written once and never changes. What the portfolio *presents*
 * (the bio, the sections, the projects) is localized where it is defined, in
 * `content.ts`, so adding a project stays a single edit in a single place.
 *
 * `pt` is the shape: the other two are typed against it, so a key added in
 * Portuguese and forgotten in English or Japanese is a build error, not a
 * blank on the page.
 *
 * Titles that break across two lines carry a real "\n" and are rendered with
 * `whitespace-pre-line` — where the line breaks is a typographic decision each
 * language gets to make for itself.
 */

import type { Lang } from "./i18n";

const pt = {
  common: {
    skipToContent: "Pular para o conteúdo",
    home: "Início",
    homeUpper: "INÍCIO",
    about: "Sobre",
    language: "Idioma",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    projectsUpper: "PROJETOS",
    projectsLower: "projetos",
    notFound: "Não encontrado",
  },

  home: {
    eyebrow: "Portfólio",
    tagline: "Quatro caminhos · Um arquivo de trabalho",
    manifestoEyebrow: "Sobre",
    manifestoTitle: "Construo mundos\ne ferramentas",
    statProjects: "Projetos",
    statRepos: "Repositórios",
    statFollowers: "Seguidores",
    statStudios: "Estúdios",
    ctaAbout: "Quem sou eu",
    ctaGithub: "Ver GitHub ↗",
    featuredEyebrow: "Selecionados",
    featuredTitle: "Trabalhos em destaque",
    featuredNote:
      "O recorte que melhor representa o que faço agora — dois jogos e dois sistemas.",
    archiveEyebrow: "Arquivo",
    archiveTitle: "Quatro frentes",
    enter: "ENTRAR",
  },

  hero: {
    open: "ABRIR",
    close: "Fechar",
    fullPage: "Página completa ↗",
  },

  category: {
    curatingEyebrow: "Em curadoria",
    curatingBody:
      "Esta frente ainda não tem projeto publicado. O trabalho existe — falta escolher o que entra aqui.",
    continueEyebrow: "Continuar",
  },

  card: {
    playable: "▶ JOGÁVEL",
    private: "PRIVADO",
    view: "VER PROJETO →",
  },

  project: {
    fieldYear: "Ano",
    fieldEngine: "Engine",
    fieldRole: "Função",
    fieldUpdated: "Atualizado",
    viewRepo: "Ver repositório",
    projectSite: "Site do projeto ↗",
    jumpToDownloads: "↓ Downloads",
    demoEyebrow: "Demonstração",
    demoTitle: "Jogue agora",
    downloadsEyebrow: "Downloads",
    downloadsTitle: "Executáveis",
    downloadsNote: "Builds publicados nas releases do GitHub.",
    downloadAction: "BAIXAR ↓",
    downloadsSuffix: "downloads",
    docsEyebrow: "Documentação",
    docsTitle: "README",
    docsPrivate:
      "Este projeto vive em um repositório privado — o código não é público, mas posso falar sobre ele.",
    docsMissing: "Ainda não há README publicado neste repositório.",
    techEyebrow: "Tecnologias",
    compositionEyebrow: "Composição",
    repoEyebrow: "Repositório",
    repoStars: "Estrelas",
    repoForks: "Forks",
    repoCreated: "Criado",
    repoPushed: "Último push",
    repoSize: "Tamanho",
    repoLicense: "Licença",
    repoReleases: "Releases",
    relatedEyebrow: "Relacionados",
    relatedTitle: "Outros trabalhos",
  },

  about: {
    eyebrow: "Sobre",
    follow: "Seguir no GitHub",
    githubLine: "{followers} seguidores · {repos} repos",
    avatarAlt: "Avatar de {name}",
    rowRole: "Função",
    rowLocation: "Local",
    rowLanguages: "Idiomas",
    rowProjects: "Projetos",
    studiosEyebrow: "Estúdios",
    whatIDoTitle: "O que eu faço",
    p1: "Comecei no GameMaker, migrei para Unity e hoje divido o tempo entre desenvolvimento de jogos e software que precisa rodar em produção. São duas disciplinas com a mesma exigência: entender o sistema por inteiro antes de escrever a primeira linha.",
    p2Before:
      "Do lado dos jogos, meu interesse é narrativa e ambientação — a razão de ",
    p2After:
      " existir. Do lado do software, o que me atrai é o problema real: um estoque que precisa fechar, um funil comercial que precisa rodar sozinho.",
    p3: "C++ entra como disciplina. Escrever um RPG de terminal sem coletor de lixo e sem engine é a forma mais honesta que achei de aprender o que a Unity abstrai para mim todos os dias.",
    toolsEyebrow: "Ferramentas",
    exploreEyebrow: "Explorar",
    skillGameDev: "Game Dev",
    skillLanguages: "Linguagens",
    skillWeb: "Web & Dados",
    skillTools: "Ferramentas",
  },

  footer: {
    works: "Trabalhos",
    links: "Links",
    aboutMe: "Sobre mim",
    contact: "Entrar em contato",
    copyEmail: "Copiar",
    emailCopied: "Copiado",
    rights: "Todos os direitos reservados.",
    colophon: "Next.js · Tailwind · Vercel — dados ao vivo da API do GitHub",
  },

  notFound: {
    eyebrow: "Erro 404",
    title: "Caminho\nperdido",
    body: "A página que você procurou não existe — ou foi movida para outra frente do arquivo.",
    back: "Voltar ao início",
  },

  player: {
    idleEyebrow: "Jogar no navegador",
    start: "▶ Iniciar",
    startNote:
      "O build é baixado só depois deste clique. Recomendado em desktop, com teclado e mouse.",
    loading: "Carregando",
    errorEyebrow: "Falha ao iniciar",
    retry: "Tentar de novo",
    fullscreen: "⛶ TELA CHEIA",
    errLoader: "Falha ao carregar o loader da Unity.",
    errCanvas: "Canvas indisponível.",
    errInstance: "createUnityInstance não foi registrado.",
    errUnknown: "Erro desconhecido ao iniciar.",
  },

  asset: {
    archive: "Arquivo",
    source: "Código-fonte",
    other: "Download",
  },

  meta: {
    keywords: [
      "desenvolvedor de jogos",
      "game developer",
      "Unity",
      "C#",
      "C++",
      "GameMaker",
      "portfólio",
    ],
  },
};

export type Dict = typeof pt;

const en: Dict = {
  common: {
    skipToContent: "Skip to content",
    home: "Home",
    homeUpper: "HOME",
    about: "About",
    language: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    projectsUpper: "PROJECTS",
    projectsLower: "projects",
    notFound: "Not found",
  },

  home: {
    eyebrow: "Portfolio",
    tagline: "Four paths · One archive of work",
    manifestoEyebrow: "About",
    manifestoTitle: "I build worlds\nand tools",
    statProjects: "Projects",
    statRepos: "Repositories",
    statFollowers: "Followers",
    statStudios: "Studios",
    ctaAbout: "Who I am",
    ctaGithub: "View GitHub ↗",
    featuredEyebrow: "Selected",
    featuredTitle: "Featured work",
    featuredNote:
      "The cut that best represents what I do right now — two games and two systems.",
    archiveEyebrow: "Archive",
    archiveTitle: "Four fronts",
    enter: "ENTER",
  },

  hero: {
    open: "OPEN",
    close: "Close",
    fullPage: "Full page ↗",
  },

  category: {
    curatingEyebrow: "In curation",
    curatingBody:
      "This front has no published project yet. The work exists — what belongs here is still being chosen.",
    continueEyebrow: "Continue",
  },

  card: {
    playable: "▶ PLAYABLE",
    private: "PRIVATE",
    view: "VIEW PROJECT →",
  },

  project: {
    fieldYear: "Year",
    fieldEngine: "Engine",
    fieldRole: "Role",
    fieldUpdated: "Updated",
    viewRepo: "View repository",
    projectSite: "Project site ↗",
    jumpToDownloads: "↓ Downloads",
    demoEyebrow: "Demo",
    demoTitle: "Play now",
    downloadsEyebrow: "Downloads",
    downloadsTitle: "Executables",
    downloadsNote: "Builds published in the project's GitHub releases.",
    downloadAction: "DOWNLOAD ↓",
    downloadsSuffix: "downloads",
    docsEyebrow: "Documentation",
    docsTitle: "README",
    docsPrivate:
      "This project lives in a private repository — the code is not public, but I am happy to talk about it.",
    docsMissing: "No README has been published in this repository yet.",
    techEyebrow: "Tech",
    compositionEyebrow: "Composition",
    repoEyebrow: "Repository",
    repoStars: "Stars",
    repoForks: "Forks",
    repoCreated: "Created",
    repoPushed: "Last push",
    repoSize: "Size",
    repoLicense: "License",
    repoReleases: "Releases",
    relatedEyebrow: "Related",
    relatedTitle: "Other work",
  },

  about: {
    eyebrow: "About",
    follow: "Follow on GitHub",
    githubLine: "{followers} followers · {repos} repos",
    avatarAlt: "Avatar of {name}",
    rowRole: "Role",
    rowLocation: "Location",
    rowLanguages: "Languages",
    rowProjects: "Projects",
    studiosEyebrow: "Studios",
    whatIDoTitle: "What I do",
    p1: "I started in GameMaker, moved to Unity, and today I split my time between game development and software that has to run in production. Two disciplines with the same demand: understand the whole system before writing the first line.",
    p2Before:
      "On the game side, what interests me is narrative and atmosphere — the reason ",
    p2After:
      " exists. On the software side, what draws me in is the real problem: an inventory that has to balance, a sales funnel that has to run on its own.",
    p3: "C++ comes in as discipline. Writing a terminal RPG with no garbage collector and no engine is the most honest way I have found to learn what Unity abstracts away for me every day.",
    toolsEyebrow: "Tools",
    exploreEyebrow: "Explore",
    skillGameDev: "Game Dev",
    skillLanguages: "Languages",
    skillWeb: "Web & Data",
    skillTools: "Tools",
  },

  footer: {
    works: "Work",
    links: "Links",
    aboutMe: "About me",
    contact: "Get in touch",
    copyEmail: "Copy",
    emailCopied: "Copied",
    rights: "All rights reserved.",
    colophon: "Next.js · Tailwind · Vercel — live data from the GitHub API",
  },

  notFound: {
    eyebrow: "Error 404",
    title: "Lost\npath",
    body: "The page you looked for does not exist — or has moved to another front of the archive.",
    back: "Back to home",
  },

  player: {
    idleEyebrow: "Play in browser",
    start: "▶ Start",
    startNote:
      "The build downloads only after this click. Best on desktop, with a keyboard and mouse.",
    loading: "Loading",
    errorEyebrow: "Failed to start",
    retry: "Try again",
    fullscreen: "⛶ FULLSCREEN",
    errLoader: "Failed to load the Unity loader.",
    errCanvas: "Canvas unavailable.",
    errInstance: "createUnityInstance was never registered.",
    errUnknown: "Unknown error while starting.",
  },

  asset: {
    archive: "Archive",
    source: "Source code",
    other: "Download",
  },

  meta: {
    keywords: [
      "game developer",
      "software developer",
      "Unity",
      "C#",
      "C++",
      "GameMaker",
      "portfolio",
    ],
  },
};

const ja: Dict = {
  common: {
    skipToContent: "本文へスキップ",
    home: "ホーム",
    homeUpper: "ホーム",
    about: "プロフィール",
    language: "言語",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
    projectsUpper: "プロジェクト",
    projectsLower: "プロジェクト",
    notFound: "見つかりません",
  },

  home: {
    eyebrow: "ポートフォリオ",
    tagline: "四つの道 · ひとつの作品アーカイブ",
    manifestoEyebrow: "プロフィール",
    manifestoTitle: "世界をつくり\n道具をつくる",
    statProjects: "プロジェクト",
    statRepos: "リポジトリ",
    statFollowers: "フォロワー",
    statStudios: "スタジオ",
    ctaAbout: "私について",
    ctaGithub: "GitHub を見る ↗",
    featuredEyebrow: "セレクション",
    featuredTitle: "注目の作品",
    featuredNote:
      "いま取り組んでいることを最もよく表す四作 — ゲーム二本とシステム二本。",
    archiveEyebrow: "アーカイブ",
    archiveTitle: "四つの領域",
    enter: "入る",
  },

  hero: {
    open: "開く",
    close: "閉じる",
    fullPage: "全ページへ ↗",
  },

  category: {
    curatingEyebrow: "選定中",
    curatingBody:
      "この領域にはまだ公開中のプロジェクトがありません。作品はありますが、ここに載せるものを選んでいるところです。",
    continueEyebrow: "つづき",
  },

  card: {
    playable: "▶ プレイ可能",
    private: "非公開",
    view: "プロジェクトを見る →",
  },

  project: {
    fieldYear: "年",
    fieldEngine: "エンジン",
    fieldRole: "担当",
    fieldUpdated: "更新",
    viewRepo: "リポジトリを見る",
    projectSite: "プロジェクトサイト ↗",
    jumpToDownloads: "↓ ダウンロード",
    demoEyebrow: "デモ",
    demoTitle: "今すぐプレイ",
    downloadsEyebrow: "ダウンロード",
    downloadsTitle: "実行ファイル",
    downloadsNote: "GitHub のリリースで公開されているビルドです。",
    downloadAction: "ダウンロード ↓",
    downloadsSuffix: "ダウンロード",
    docsEyebrow: "ドキュメント",
    docsTitle: "README",
    docsPrivate:
      "このプロジェクトは非公開リポジトリにあります。コードは公開していませんが、内容についてはお話しできます。",
    docsMissing: "このリポジトリにはまだ README が公開されていません。",
    techEyebrow: "技術",
    compositionEyebrow: "構成",
    repoEyebrow: "リポジトリ",
    repoStars: "スター",
    repoForks: "フォーク",
    repoCreated: "作成",
    repoPushed: "最終プッシュ",
    repoSize: "サイズ",
    repoLicense: "ライセンス",
    repoReleases: "リリース",
    relatedEyebrow: "関連",
    relatedTitle: "ほかの作品",
  },

  about: {
    eyebrow: "プロフィール",
    follow: "GitHub でフォロー",
    githubLine: "フォロワー {followers} · リポジトリ {repos}",
    avatarAlt: "{name} のアバター",
    rowRole: "担当",
    rowLocation: "所在地",
    rowLanguages: "言語",
    rowProjects: "プロジェクト",
    studiosEyebrow: "スタジオ",
    whatIDoTitle: "やっていること",
    p1: "GameMaker から始めて Unity に移り、いまはゲーム開発と、本番環境で動かすソフトウェアの開発に時間を分けています。どちらも要求は同じです — 最初の一行を書く前に、システム全体を理解すること。",
    p2Before: "ゲームの側で関心があるのは、物語と空気感です。",
    p2After:
      " が存在する理由もそこにあります。ソフトウェアの側で惹かれるのは現実の課題です。帳尻を合わせなければならない在庫、ひとりでに回らなければならない営業のファネル。",
    p3: "C++ は鍛錬として取り組んでいます。ガベージコレクタもエンジンもなしにターミナル RPG を書くことは、Unity が毎日私のために隠してくれているものを学ぶ、いちばん正直な方法でした。",
    toolsEyebrow: "ツール",
    exploreEyebrow: "探索",
    skillGameDev: "ゲーム開発",
    skillLanguages: "言語",
    skillWeb: "Web ＆ データ",
    skillTools: "ツール",
  },

  footer: {
    works: "作品",
    links: "リンク",
    aboutMe: "私について",
    contact: "お問い合わせ",
    copyEmail: "コピー",
    emailCopied: "コピーしました",
    rights: "無断転載を禁じます。",
    colophon: "Next.js · Tailwind · Vercel — GitHub API のライブデータ",
  },

  notFound: {
    eyebrow: "エラー 404",
    title: "失われた\n道",
    body: "お探しのページは存在しないか、アーカイブの別の領域へ移動しました。",
    back: "ホームへ戻る",
  },

  player: {
    idleEyebrow: "ブラウザでプレイ",
    start: "▶ スタート",
    startNote:
      "ビルドはこのクリックの後にダウンロードされます。キーボードとマウスのあるデスクトップを推奨します。",
    loading: "読み込み中",
    errorEyebrow: "起動に失敗しました",
    retry: "再試行",
    fullscreen: "⛶ 全画面",
    errLoader: "Unity のローダーを読み込めませんでした。",
    errCanvas: "キャンバスを利用できません。",
    errInstance: "createUnityInstance が登録されていません。",
    errUnknown: "起動中に不明なエラーが発生しました。",
  },

  asset: {
    archive: "アーカイブ",
    source: "ソースコード",
    other: "ダウンロード",
  },

  meta: {
    keywords: [
      "ゲーム開発者",
      "game developer",
      "Unity",
      "C#",
      "C++",
      "GameMaker",
      "ポートフォリオ",
    ],
  },
};

const DICTS: Record<Lang, Dict> = { pt, en, ja };

/** The whole interface vocabulary for one language. */
export function dict(lang: Lang): Dict {
  return DICTS[lang];
}

/**
 * Fills `{name}` slots in a phrase. Word order around a value is not the same
 * in the three languages — "12 seguidores" against "フォロワー 12" — so a
 * sentence with a number in it has to be translated whole, not concatenated.
 */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
