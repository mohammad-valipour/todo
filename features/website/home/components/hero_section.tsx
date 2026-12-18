import Link from "next/link";
import {ArrowLeft, CheckCircle2, Sparkles} from "lucide-react";
import DashboardPreview from "@/features/website/home/components/dashboard_preview";

export default function HeroSection() {
    return (
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
            {/* Content */}
            <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-2 text-xs font-semibold text-primary">
                    <Sparkles size={16}/>
                    مدیریت ساده کارهای روزانه
                </span>

                <h1 className="mt-6 text-4xl font-black leading-relaxed sm:text-5xl">
                    روزت را با
                    <span className="text-primary"> نظم و تمرکز </span>
                    مدیریت کن.
                </h1>

                <p className="mt-5 text-sm leading-8 text-muted-foreground sm:text-base">
                    با کارا کارهای روزانه‌ات را ثبت کن، برنامه‌ریزی کن و قدم‌به‌قدم به هدف‌هایت نزدیک شو.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                        href="/register"
                        className="flex h-12 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
                    >
                        شروع رایگان
                        <ArrowLeft size={17}/>
                    </Link>

                    <Link
                        href="#features"
                        className="flex h-12 items-center rounded-lg border border-border px-6 text-sm font-semibold hover:bg-surface-hover"
                    >
                        امکانات کارا
                    </Link>

                </div>

                <div className="mt-6 flex flex-wrap gap-5">
                    <span className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 size={16} className="text-success"/>
                        ساده و کاربردی
                    </span>

                    <span className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 size={16} className="text-success"/>
                        ریسپانسیو
                    </span>
                </div>

            </div>

            {/* Preview */}
            <DashboardPreview/>
        </section>
    );
}