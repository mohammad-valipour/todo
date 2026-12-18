"use client";

import {useMutation} from "@tanstack/react-query";
import {loginActions} from "@/features/auth/login/actions/login_actions";
import {registerActions} from "@/features/auth/register/actions/register_actions";
import {logoutAction} from "@/features/auth/logout_action";

// بارگذاری کامل صفحه، تا کش کاربر قبلی هم پاک شود
function useAuth(action: (formData: FormData) => Promise<{ error: string | null }>) {
    return useMutation({
        mutationFn: action,
        onSuccess: ({error}) => {
            if (!error) window.location.assign("/panel/all");
        },
    });
}

export const useLogin = () => useAuth(loginActions);
export const useRegister = () => useAuth(registerActions);

export function useLogout() {
    return useMutation({
        mutationFn: logoutAction,
        onSuccess: () => window.location.assign("/login"),
    });
}
