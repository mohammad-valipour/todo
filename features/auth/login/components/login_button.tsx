"use client";

import {useFormStatus} from "react-dom";
import {LoaderCircle} from "lucide-react";

export default function LoginButton() {
    const {pending} = useFormStatus();
    return (
        <button
            type="submit"
            disabled={pending}
            className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
            {
                pending
                    ? <p><LoaderCircle className="h-4 w-4 animate-spin"/> در حال ورود...</p>
                    : "ورود"
            }
        </button>
    );
}