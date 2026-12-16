import type {LucideIcon} from "lucide-react";
import {
    CalendarDays,
    ListTodo,
    Target,
    TrendingUp,
} from "lucide-react";

interface FeatureType {
    icon: LucideIcon;
    title: string;
    description: string;
}

interface StepType {
    number: string;
    title: string;
    description: string;
}

export const FEATURES: FeatureType[] = [
    {
        icon: ListTodo,
        title: "مدیریت آسان کارها",
        description: "تمام کارهای روزانه‌ات را در یک محیط ساده مدیریت کن.",
    },
    {
        icon: CalendarDays,
        title: "برنامه‌ریزی دقیق",
        description: "برای هر کار زمان مشخص کن و برنامه‌ات را دنبال کن.",
    },
    {
        icon: Target,
        title: "تعیین اولویت",
        description: "ابتدا روی کارهای مهم‌تر تمرکز کن.",
    },
    {
        icon: TrendingUp,
        title: "پیگیری پیشرفت",
        description: "کارهای انجام‌شده و باقی‌مانده را بررسی کن.",
    },
];

export const STEPS: StepType[] = [
    {
        number: "۰۱",
        title: "ثبت‌نام کن",
        description: "حساب کاربری خودت را در چند لحظه بساز.",
    },
    {
        number: "۰۲",
        title: "کارهایت را ثبت کن",
        description: "وظایف و زمان انجام آن‌ها را مشخص کن.",
    },
    {
        number: "۰۳",
        title: "پیشرفت کن",
        description: "کارها را انجام بده و نتیجه را دنبال کن.",
    },
];

export const SAMPLE_TODOS = [
    {
        id: 1,
        title: "طراحی رابط کاربری",
        category: "کاری",
        completed: true,
    },
    {
        id: 2,
        title: "مطالعه TypeScript",
        category: "مطالعه",
        completed: false,
    },
    {
        id: 3,
        title: "پیاده‌روی روزانه",
        category: "شخصی",
        completed: false,
    },
] as const;