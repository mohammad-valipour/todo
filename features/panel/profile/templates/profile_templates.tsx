"use client";

import LogoutButton from "@/components/share/logout_button";
import {useProfile, useUpdateProfile} from "@/queries/profile_queries";

const inputClassName = "w-full rounded-lg border border-border bg-input px-4 py-3 text-sm";

export default function ProfileTemplates() {
    const {data: profile, isError} = useProfile();
    const update = useUpdateProfile();

    if (isError) return <p role="alert" className="text-danger">دریافت اطلاعات ناموفق بود.</p>;
    if (!profile) return <p>در حال بارگذاری...</p>;

    return (
        <main className="w-full max-w-md bg-surface rounded-xl border border-border p-4 space-y-4">
            <h2 className="font-bold">پروفایل</h2>

            <form
                className="space-y-4"
                onSubmit={event => {
                    event.preventDefault();
                    const form = new FormData(event.currentTarget);
                    update.mutate({
                        firstName: String(form.get("firstName")),
                        lastName: String(form.get("lastName")),
                    });
                }}
            >
                <label className="block text-sm">
                    نام
                    <input name="firstName" defaultValue={profile.firstName} required minLength={3} className={inputClassName}/>
                </label>

                <label className="block text-sm">
                    نام خانوادگی
                    <input name="lastName" defaultValue={profile.lastName} required minLength={3} className={inputClassName}/>
                </label>

                <label className="block text-sm">
                    نام کاربری
                    <input value={profile.userName} readOnly className={`${inputClassName} text-muted-foreground`}/>
                </label>

                {update.data?.error && <p role="alert" className="text-sm text-danger">{update.data.error}</p>}
                {update.data?.error === null && <p role="status" className="text-sm text-success">ذخیره شد.</p>}
                {update.isError && <p role="alert" className="text-sm text-danger">ذخیره نشد. دوباره تلاش کنید.</p>}

                <button disabled={update.isPending}
                        className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground">
                    ذخیره تغییرات
                </button>
            </form>

            <LogoutButton/>
        </main>
    );
}
