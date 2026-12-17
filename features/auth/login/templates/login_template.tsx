import Link from "next/link";

import LoginButton from "@/features/auth/login/components/login_button";
import LoginForm from "@/features/auth/login/components/login_form";
import {loginActions} from "@/features/auth/login/actions/login_actions";

export default function LoginTemplates() {
    return (
        <main className="w-full mx-auto flex items-center justify-center px-4 py-10">
            <section
                className="w-full max-w-md space-y-6 rounded-2xl border border-border bg-surface p-6 sm:p-8">
                <div className="space-y-2 text-center">
                    <h1 className="text-2xl font-bold tracking-tight">
                        ورود به حساب کاربری
                    </h1>

                    <p className="text-sm leading-6 text-muted-foreground">
                        برای ورود، نام کاربری و رمز عبور خود را وارد کنید.
                    </p>
                </div>

                <form action={loginActions} className="space-y-5">
                    <LoginForm/>
                    <LoginButton/>
                </form>

                <div className="text-center text-sm text-muted-foreground">
                    حساب کاربری ندارید؟

                    <Link
                        href="/register"
                        className="mr-1 font-semibold text-primary hover:text-primary-hover"
                    >
                        ثبت‌نام کنید
                    </Link>
                </div>
            </section>
        </main>
    );
}