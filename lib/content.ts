import { BookOpen, Building2, CalendarDays, MessageSquare, Sparkles, UsersRound } from "lucide-react";

export const services = [
  {
    title: "管理職研修",
    description: "評価、育成、1on1、チーム運営を現場の行動に落とし込むプログラムです。",
    points: ["新任管理職の立ち上がり", "部下育成の型づくり", "対話と意思決定の質向上"],
  },
  {
    title: "若手育成プログラム",
    description: "若手社員が仕事の意味を捉え、自走と協働の土台を作る育成設計です。",
    points: ["キャリア観の言語化", "離職リスクの早期把握", "現場メンターとの接続"],
  },
  {
    title: "オンボーディング設計",
    description: "入社前後の接点、受け入れ体制、早期活躍までを一連の体験として整えます。",
    points: ["中途入社者の早期活躍", "受け入れ側の役割整理", "90日間の行動設計"],
  },
  {
    title: "組織開発ワークショップ",
    description: "部門間連携、組織文化、エンゲージメント課題を対話から前進させます。",
    points: ["組織課題の可視化", "対話の場づくり", "施策実行への合意形成"],
  },
];

export const seminars = [
  {
    id: "seminar-manager-walls",
    slug: "manager-walls",
    title: "新任管理職がつまずく3つの壁と育成設計",
    date: "2026年8月20日",
    time: "14:00-15:30",
    format: "オンライン",
    summary: "新任管理職が抱えやすい不安と行動停滞を、育成体系と現場支援の両面から整理します。",
    target: "人事責任者、人材開発担当者、事業部長",
  },
  {
    id: "seminar-onboarding",
    slug: "onboarding",
    title: "若手社員の離職を防ぐオンボーディングの作り方",
    date: "2026年9月4日",
    time: "11:00-12:00",
    format: "オンライン",
    summary: "入社後の不安、現場との接続、成長実感を設計し、早期離職を防ぐ考え方を扱います。",
    target: "採用・育成担当者、現場マネージャー",
  },
  {
    id: "seminar-1on1",
    slug: "one-on-one",
    title: "1on1を形骸化させないためのマネージャー育成",
    date: "2026年9月18日",
    time: "15:00-16:30",
    format: "オンライン",
    summary: "1on1を面談イベントで終わらせず、日常の育成行動に接続する実践ポイントを紹介します。",
    target: "人事部長、管理職育成担当者",
  },
];

export const navigation = [
  { href: "/", label: "トップ" },
  { href: "/about", label: "会社紹介" },
  { href: "/services", label: "サービス" },
  { href: "/seminars", label: "セミナー" },
  { href: "/materials", label: "資料請求" },
  { href: "/contact", label: "お問い合わせ" },
];

export const featureCards = [
  {
    icon: Sparkles,
    title: "社員体験から設計",
    shortText: "接点をつなぎ、学びを体験にする。",
    text: "研修単体ではなく、受講前後の接点、現場実践、対話の機会まで含めて支援します。",
  },
  {
    icon: UsersRound,
    title: "現場に残る育成",
    shortText: "人事と現場が同じ言葉で動く。",
    text: "管理職と人事が同じ言葉で育成を語れるように、実践しやすい型を整えます。",
  },
  {
    icon: Building2,
    title: "成長企業に特化",
    shortText: "拡大期の組織に育成の骨格を作る。",
    text: "100〜1000名規模の組織で起きやすい、育成の属人化と定着課題に向き合います。",
  },
];

export const ctaItems = [
  { href: "/contact", label: "相談する", icon: MessageSquare },
  { href: "/materials", label: "資料を見る", icon: BookOpen },
  { href: "/seminars", label: "セミナーへ", icon: CalendarDays },
];
