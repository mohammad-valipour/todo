"use client";

import {LogOut} from "lucide-react";
import {useLogout} from "@/queries/auth_queries";

export default function LogoutButton() {
    const {mutate, isPending} = useLogout();

    return (
        <button
            type="button"
            onClick={() => mutate()}
            disabled={isPending}
            className="mt-2 w-full flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-danger hover:bg-danger-bg cursor-pointer"
        >
            <LogOut size={18}/>
            <span>خروج از حساب</span>
        </button>
    );
}
