export const siteConfig = {
  name: "石橋 統伍",
  nameEn: "Togo Ishibashi",
  role: "Backend Engineer Candidate",
  description:
    "情報工学を学ぶ就活中の学生です。API設計・データベース設計・認証基盤の実装を中心に、安定して運用できるバックエンド開発を意識しています。チーム開発や個人開発で得た経験を活かし、実務で価値を出せるバックエンドエンジニアを目指しています。",
  email: "your.email@example.com",
  github: "https://github.com/yourusername",
};

export const aboutData = {
  philosophy:
    "「技術は手段であり、目的はユーザーの課題解決」をモットーに、常にユーザー視点を忘れないエンジニアリングを心がけています。新しい技術のキャッチアップを怠らず、最適な技術選定で質の高いプロダクトを提供します。",
  highlights: [
    {
      title: "ユーザーファースト",
      description:
        "技術の選定からUI設計まで、常にユーザー体験を最優先に考えます。",
    },
    {
      title: "継続的な学習",
      description:
        "最新の技術トレンドを追い続け、実践を通じてスキルを磨いています。",
    },
    {
      title: "チーム開発",
      description:
        "コードレビューやペアプログラミングを通じて、チーム全体の技術力向上に貢献します。",
    },
  ],
};

export type SkillCategory = {
  category: string;
  skills: { name: string; level: number }[];
};

export const skillsData: SkillCategory[] = [
  {
    category: "Backend Core",
    skills: [
      { name: "TypeScript", level: 86 },
      { name: "REST API Design", level: 82 },
      { name: "Node.js / Next.js Route Handler", level: 80 },
      { name: "Prisma ORM", level: 80 },
    ],
  },
  {
    category: "Database / Auth",
    skills: [
      { name: "Supabase", level: 82 },
      { name: "SQLite", level: 78 },
      { name: "JWT Authentication", level: 79 },
      { name: "Data Modeling", level: 76 },
    ],
  },
  {
    category: "Frontend / Mobile (実装経験)",
    skills: [
      { name: "React / Next.js", level: 80 },
      { name: "React Native (Expo)", level: 84 },
      { name: "Tailwind CSS", level: 78 },
      { name: "react-native-maps", level: 80 },
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  github?: string;
  demo?: string;
  period: string;
};

export const projectsData: Project[] = [
  {
    title: "ポートフォリオサイト",
    description:
      "Next.js + TypeScriptで構築したポートフォリオ。データ駆動で各セクションを管理し、保守しやすい構成を意識して実装。情報設計・コンポーネント分割・運用時の更新性を重視。",
    tags: ["Next.js", "TypeScript", "Data-driven UI", "Component Design"],
    github: "https://github.com/yourusername/portfolio",
    demo: "#",
    period: "2026年3月",
  },
  {
    title: "new-trip-app（旅行アプリ）",
    description:
      "Supabaseをバックエンドとして利用し、旅行・写真・メンバー情報を扱うデータ設計を実装。写真アップロード、位置情報付き保存、通知スケジューリングまで含め、モバイルアプリのデータフローを一貫して設計。",
    tags: [
      "Supabase",
      "TypeScript",
      "Data Modeling",
      "Storage",
      "Push Notification",
      "React Native (Expo)",
    ],
    period: "2025年 - 2026年",
  },
  {
    title: "ShareWallet（共有家計簿）",
    description:
      "バックエンド志向で設計した共有家計簿Webアプリ。JWT認証、グループ/メンバー/支出の自作API実装、Prisma + SQLiteによるデータ管理、予算進捗集計ロジックを実装し、複数人利用を想定した構成を構築。",
    tags: [
      "REST API",
      "Prisma",
      "SQLite",
      "JWT",
      "Next.js Route Handler",
      "TypeScript",
      "Recharts",
    ],
    period: "2025年 - 2026年",
  },
];

export type Experience = {
  period: string;
  title: string;
  organization: string;
  description: string;
  type: "education" | "work" | "project";
};

export const experienceData: Experience[] = [
  {
    period: "2024年4月 - 現在",
    title: "ソフトウェアエンジニア（インターン）",
    organization: "株式会社〇〇",
    description:
      "Webアプリケーションの開発に従事。React / Next.jsを用いたフロントエンド開発を中心に、APIの設計・実装も担当。",
    type: "work",
  },
  {
    period: "2023年4月 - 現在",
    title: "情報工学科",
    organization: "〇〇大学",
    description:
      "コンピュータサイエンスの基礎を学び、アルゴリズム、データベース、ネットワークなどの幅広い知識を習得。",
    type: "education",
  },
  {
    period: "2023年9月 - 2024年3月",
    title: "プログラミングサークル代表",
    organization: "〇〇サークル",
    description:
      "メンバー30名のプログラミングサークルを運営。ハッカソンの企画・開催や勉強会の定期開催を主導。",
    type: "project",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];
