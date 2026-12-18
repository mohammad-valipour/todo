import Link from "next/link";
import Logo from "@/components/share/logo";

export default function HeaderLayout() {
    return (
        <header className="border-b border-border bg-surface">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">

                <Logo/>

                <div className="flex items-center gap-2">
                    <Link
                        href="/login"
                        className="rounded-lg px-4 py-2 text-sm hover:bg-surface-hover"
                    >
                        ورود
                    </Link>

                    <Link
                        href="/register"
                        className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
                    >
                        ثبت‌نام
                    </Link>
                </div>

            </div>
        </header>
    );
}