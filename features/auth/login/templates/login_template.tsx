"use client";

import Link from "next/link";

import LoginButton from "@/features/auth/login/components/login_button";
import LoginForm from "@/features/auth/login/components/login_form";
import {useLogin} from "@/queries/auth_queries";

export default function LoginTemplates() {
    const {mutate, data, isPending, isError} = useLogin();
    const error = data?.error ?? (isError ? "ارتباط با سرور برقرار نشد." : null);
    // تا رفتن به پنل، دکمه قفل بماند
    const busy = isPending || data?.error === null;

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

                <form
                    method="post"
                    onSubmit={event => {
                        event.preventDefault();
                        mutate(new FormData(event.currentTarget));
                    }}
                    className="space-y-5"
                >
                    <LoginForm/>
                    {error && <p role="alert" className="text-sm text-danger">{error}</p>}
                    <LoginButton pending={busy}/>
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
