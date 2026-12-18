import Link from "next/link";
import {ArrowLeft} from "lucide-react";

export default function CtaSection() {
    return (
        <section className="mx-4 mb-16 rounded-2xl bg-primary px-5 py-12 text-center text-primary-foreground sm:mx-6">
            <h2 className="text-2xl font-bold">
                آماده‌ای منظم‌تر پیش بری؟
            </h2>

            <p className="mt-4 text-sm leading-7 opacity-80">
                همین حالا حساب کاربری بساز و مدیریت کارهایت را شروع کن.
            </p>

            <Link
                href="/register"
                className="mx-auto mt-6 inline-flex h-12 items-center gap-2 rounded-lg bg-white px-6 text-sm font-bold text-indigo-700 hover:bg-indigo-50"
            >
                ساخت حساب کاربری
                <ArrowLeft size={17}/>
            </Link>
        </section>
    );
}