import {
  BarChart3,
  Building2,
  ListChecks,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react";
import type {
  AboutContent,
  CollaborationContent,
  CtaContent,
  FeaturesContent,
  FooterContent,
  HeroContent,
  HeroPreview,
  NavActions,
  NavLink,
  OrganizationContent,
  ProgressContent,
  TasksContent,
} from "../types/landing.types";

export const navLinks: NavLink[] = [
  { href: "#features", label: "ویژگی‌ها" },
  { href: "#about", label: "درباره ما" },
];

export const navActions: NavActions = {
  login: { href: "/login", label: "ورود" },
  getStarted: { href: "/create-organization", label: "شروع کنید" },
};

export const footerLinks: NavLink[] = [
  { href: "#features", label: "ویژگی‌ها" },
  { href: "#about", label: "درباره ما" },
  { href: "/login", label: "ورود" },
  { href: "/create-organization", label: "ساخت سازمان" },
];

export const heroContent: HeroContent = {
  badge: "پلتفرم مدیریت پروژه و تیم",
  title: "کار تیم را شفاف، منظم و هم‌راستا نگه دارید.",
  description:
    "TaskFlow پروژه‌ها، وظایف و همکاری روزمره تیم شما را در یک فضای مشترک جمع می‌کند تا پیشرفت کار همیشه روشن باشد.",
  highlights: [
    "ساخت سازمان در چند مرحله ساده",
    "ثبت‌نام کارمندان فقط با دعوت‌نامه سازمان",
  ],
  primaryAction: { href: "/create-organization", label: "شروع کنید" },
  secondaryAction: { href: "/login", label: "ورود به حساب" },
};

export const heroPreview: HeroPreview = {
  projectName: "پروژه وب‌سایت شرکتی",
  teamName: "تیم محصول",
  progressLabel: "۷۵٪ پیشرفت",
  tasks: [
    {
      title: "طراحی صفحه اصلی",
      status: "در حال انجام",
      tone: "info",
      progress: 65,
    },
    { title: "متن صفحه فرود", status: "بازبینی", tone: "warning", progress: 90 },
    {
      title: "آزمایش فرم ثبت‌نام",
      status: "انجام شد",
      tone: "success",
      progress: 100,
    },
  ],
  footerLeft: "۳ وظیفه فعال",
  footerRight: "آخرین به‌روزرسانی: امروز",
  completedTitle: "وظیفه تکمیل شد",
  completedTask: "آزمایش فرم ثبت‌نام",
};

export const featuresContent: FeaturesContent = {
  intro: {
    eyebrow: "ویژگی‌ها",
    title: "همه‌چیز برای مدیریت کار تیم، در یک جا",
    description:
      "TaskFlow ابزارهای روزمره تیم را ساده می‌کند تا روی کار اصلی تمرکز کنید.",
  },
  items: [
    {
      icon: ListChecks,
      title: "مدیریت وظایف",
      description:
        "وظایف را بسازید، ویرایش کنید و وضعیت هر کدام را روشن ببینید.",
    },
    {
      icon: Users,
      title: "همکاری تیمی",
      description:
        "اعضا، مسئولیت‌ها و فعالیت‌های تازه تیم را یک‌جا دنبال کنید.",
    },
    {
      icon: BarChart3,
      title: "پیگیری پیشرفت",
      description:
        "پیشرفت پروژه‌ها و وظایف را با نماهای خلاصه و روشن بسنجید.",
    },
    {
      icon: ShieldCheck,
      title: "سازمان و دسترسی‌ها",
      description:
        "هر سازمان اعضا و نقش‌های خود را مدیریت می‌کند؛ عضویت جدا از حساب کاربر است.",
    },
  ],
};

export const tasksContent: TasksContent = {
  intro: {
    eyebrow: "مدیریت وظایف",
    title: "نمای کامل وظایف، از ایجاد تا تحویل",
    description:
      "وظایف را در فهرست روزانه، تقویم موعدها یا پروژه‌های مربوط دنبال کنید. هر وظیفه وضعیت و پیشرفت روشنی دارد و کارهای نزدیک را از دست نمی‌دهید.",
  },
  capabilities: [
    "نمای فهرست با جست‌وجو و فیلتر وضعیت",
    "تقویم موعدها برای برنامه‌ریزی کارها",
    "ویرایش سریع و تکمیل گروهی وظایف",
    "پیگیری فعالیت‌های اخیر تیم",
  ],
  previewTitle: "وظیفه‌های اخیر",
  previewPeriod: "این هفته",
  rows: [
    {
      title: "طراحی صفحه اصلی",
      project: "وب‌سایت شرکتی",
      status: "در حال انجام",
      tone: "info",
    },
    {
      title: "متن صفحه فرود",
      project: "وب‌سایت شرکتی",
      status: "بازبینی",
      tone: "warning",
    },
    {
      title: "گزارش عملکرد ماهانه",
      project: "کمپین پاییز",
      status: "انجام شد",
      tone: "success",
    },
  ],
};

export const collaborationContent: CollaborationContent = {
  intro: {
    eyebrow: "همکاری تیمی",
    title: "همکاری روزمره، بدون رفت‌وبرگشت‌های اضافه",
    description:
      "همه اعضای تیم در یک فضای مشترک کار می‌کنند. مسئولیت‌ها روشن است و تغییرهای مهم در جریان فعالیت‌های تیم دیده می‌شود.",
  },
  cardTitle: "همکاری تیم",
  activities: [
    {
      initial: "م",
      name: "مبینا احمدی",
      message: "وظیفه «طراحی صفحه اصلی» را به سارا سپرد.",
      time: "۱۰ دقیقه پیش",
    },
    {
      initial: "س",
      name: "سارا رضایی",
      message: "وضعیت وظیفه «متن صفحه فرود» را به بازبینی تغییر داد.",
      time: "۲۵ دقیقه پیش",
    },
    {
      initial: "ع",
      name: "علی محمدی",
      message: "پروژه «کمپین پاییز» را ایجاد کرد.",
      time: "۱ ساعت پیش",
    },
  ],
  points: [
    "مسئولیت هر وظیفه مشخص است و کسی از کارها جا نمی‌ماند.",
    "فعالیت‌های مهم تیم در یک جریان روشن ثبت می‌شود.",
    "اعضای تازه با دعوت‌نامه سازمان به تیم می‌پیوندند.",
  ],
};

export const progressContent: ProgressContent = {
  intro: {
    eyebrow: "پیگیری پیشرفت",
    title: "پیشرفت پروژه‌ها را همیشه در دید داشته باشید",
    description:
      "با نماهای خلاصه ببینید هر پروژه تا کجا پیش رفته است. کارهای نزدیک به موعد و وظایف در حال انجام را زودتر شناسایی کنید و برنامه تیم را به‌موقع تنظیم کنید.",
  },
  stats: [
    { label: "پروژه‌های فعال", value: "۳" },
    { label: "وظایف در حال انجام", value: "۱۲" },
  ],
  cardTitle: "پیشرفت پروژه‌ها",
  projects: [
    { name: "وب‌سایت شرکتی", value: 75, status: "در حال انجام", tone: "info" },
    {
      name: "اپلیکیشن موبایل",
      value: 45,
      status: "برنامه‌ریزی",
      tone: "warning",
    },
    { name: "کمپین پاییز", value: 90, status: "بازبینی", tone: "success" },
  ],
};

export const organizationContent: OrganizationContent = {
  intro: {
    eyebrow: "سازمان و دسترسی‌ها",
    title: "هر سازمان، فضای کاری و اعضای خودش",
    description:
      "عضویت در سازمان جدا از حساب کاربری است. سازمان تعیین می‌کند هر عضو چه نقشی داشته باشد و اعضای تازه فقط با دعوت‌نامه اضافه می‌شوند.",
  },
  steps: [
    {
      icon: Building2,
      title: "ساخت سازمان",
      description: "مدیر سازمان، حساب و فضای سازمان را در چند مرحله می‌سازد.",
    },
    {
      icon: UserPlus,
      title: "دعوت اعضا",
      description:
        "اعضا فقط از طریق دعوت‌نامه و با ایمیل مشخص به سازمان می‌پیوندند.",
    },
    {
      icon: ShieldCheck,
      title: "مدیریت نقش‌ها",
      description:
        "نقش هر عضو را سازمان تعیین می‌کند؛ کاربر نقش خود را انتخاب نمی‌کند.",
    },
  ],
};

export const aboutContent: AboutContent = {
  intro: {
    eyebrow: "درباره TaskFlow",
    title: "یک فضای کاری مشترک برای کار تیمی",
    description:
      "TaskFlow برای تیم‌هایی ساخته شده است که می‌خواهند پروژه‌ها، وظایف و همکاری روزمره‌شان را ساده و شفاف مدیریت کنند. هر سازمان فضای مخصوص خود را دارد و اعضای آن با دعوت‌نامه به سازمان می‌پیوندند.",
  },
  secondaryParagraph:
    "از ساخت سازمان تا تحویل پروژه، همه‌چیز در یک برنامه یکپارچه در دسترس است؛ بدون ابزارهای پراکنده و بدون پیگیری‌های دستی.",
  primaryAction: { href: "/create-organization", label: "ساخت سازمان" },
  secondaryAction: { href: "/login", label: "ورود به حساب" },
  highlights: [
    {
      icon: ListChecks,
      title: "تمرکز بر کارهای مهم",
      description: "وظایف، موعدها و پروژه‌ها در یک نما کنار هم دیده می‌شوند.",
    },
    {
      icon: Users,
      title: "همکاری روشن تیم",
      description:
        "هر عضو می‌داند چه کاری با اوست و کارها تا کجا پیش رفته‌اند.",
    },
    {
      icon: ShieldCheck,
      title: "دسترسی‌های سازمان‌محور",
      description: "هر سازمان اعضا و نقش‌های خود را مدیریت می‌کند.",
    },
  ],
};

export const ctaContent: CtaContent = {
  title: "آماده‌اید کار تیم را ساده‌تر کنید؟",
  description:
    "سازمان خود را بسازید و تیم‌تان را برای همکاری در TaskFlow دعوت کنید.",
  note: "عضو تیم هستید؟ دعوت‌نامه مدیر سازمان را باز کنید و ثبت‌نام خود را کامل کنید.",
  primaryAction: { href: "/create-organization", label: "شروع کنید" },
  secondaryAction: { href: "/login", label: "ورود به حساب" },
};

export const footerContent: FooterContent = {
  description:
    "TaskFlow فضای مشترکی برای پروژه‌ها، وظایف و همکاری روزمره تیم شماست.",
  copyright: "© TaskFlow",
  tagline: "مدیریت شفاف کارها، از شروع تا تحویل.",
};
