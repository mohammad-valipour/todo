"use client";

import {LoaderCircle} from "lucide-react";

export default function RegisterButton({pending}: { pending: boolean }) {
    return (
        <button
            type="submit"
            disabled={pending}
            className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
            {
                pending
                    ? <span className="flex items-center justify-center gap-2"><LoaderCircle className="h-4 w-4 animate-spin"/>در حال ثبت نام...</span>
                    : "ثبت نام"
            }
        </button>
    );
}
