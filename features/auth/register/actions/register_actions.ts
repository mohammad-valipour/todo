"use server";

import bcrypt from "bcrypt";
import {registerSchema} from "@/features/auth/register/validations/register_validator";
import {userRepository} from "@/repositories/user_repository";
import {setSession} from "@/lib/session";

export async function registerActions(formData: FormData) {
    const result = registerSchema.safeParse(Object.fromEntries(formData));
    if (!result.success) return {error: result.error.issues[0].message};

    const taken = {error: "این نام کاربری قبلاً ثبت شده است."};

    try {
        if (await userRepository.findUserName(result.data.userName)) return taken;

        const password = await bcrypt.hash(result.data.password, 12);
        const user = await userRepository.create({...result.data, password});

        await setSession(user.id);
        return {error: null};
    } catch (error) {
        // دو ثبت‌نام هم‌زمان با یک نام کاربری
        if ((error as { code?: number }).code === 11000) return taken;

        console.error("Register Error:", error);
        return {error: "در ثبت‌نام مشکلی رخ داد. لطفاً دوباره تلاش کنید."};
    }
}
