"use server";

import bcrypt from "bcrypt";
import {loginSchema} from "@/features/auth/login/validations/login_validator";
import {userRepository} from "@/repositories/user_repository";
import {setSession} from "@/lib/session";

export async function loginActions(formData: FormData) {
    const result = loginSchema.safeParse(Object.fromEntries(formData));
    if (!result.success) return {error: result.error.issues[0].message};

    try {
        const user = await userRepository.findUserName(result.data.userName);

        // اول وجود کاربر، بعد رمز
        if (!user || !(await bcrypt.compare(result.data.password, user.password))) {
            return {error: "نام کاربری یا رمز عبور اشتباه است."};
        }

        await setSession(user.id);
        return {error: null};
    } catch (error) {
        console.error("Login Error:", error);
        return {error: "در ورود مشکلی رخ داد. لطفاً دوباره تلاش کنید."};
    }
}
