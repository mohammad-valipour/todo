"use client";

import Link from "next/link";

import RegisterButton from "@/features/auth/register/components/register_button";
import RegisterForm from "@/features/auth/register/components/register_form";
import {useRegister} from "@/queries/auth_queries";

export default function RegisterTemplates() {
    const {mutate, data, isPending, isError} = useRegister();
    const error = data?.error ?? (isError ? "ارتباط با سرور برقرار نشد." : null);
    // تا رفتن به پنل، دکمه قفل بماند
    const busy = isPending || data?.error === null;

    return (
        <main className="w-full mx-auto flex items-center justify-center px-4 py-10">
            <section className="w-full max-w-md space-y-6 rounded-2xl border border-border bg-surface p-6 sm:p-8">
                <div className="space-y-2 text-center">
                    <h1 className="text-2xl font-bold tracking-tight">
                        ایجاد حساب کاربری
                    </h1>

                    <p className="text-sm leading-6 text-muted-foreground">
                        برای ثبت‌نام، اطلاعات خود را وارد کنید.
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
                    <RegisterForm/>
                    {error && <p role="alert" className="text-sm text-danger">{error}</p>}
                    <RegisterButton pending={busy}/>
                </form>

                <div className="text-center text-sm text-muted-foreground">
                    حساب کاربری دارید؟
                    <Link
                        href="/login"
                        className="mr-1 font-semibold text-primary transition-colors hover:text-primary-hover"
                    >
                        وارد شوید
                    </Link>
                </div>
            </section>
        </main>
    );
}
