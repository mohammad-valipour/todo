"use server";

import {loginSchema} from "@/features/auth/login/validations/login_validator";
import {connectToMongo} from "@/database/mongodb";
import bcrypt from "bcrypt";
import User from "@/schemas/user_schema";
import createToken from "@/lib/create_token";
import {cookies} from "next/headers";
import {redirect} from "next/navigation";

export async function loginActions(formData: FormData) {
    const userName = formData.get("userName");
    const password = formData.get("password");

    const result = loginSchema.safeParse({
        userName: userName,
        password: password,
    });

    // Handle Validation Errors
    if (!result.success) {
        const errors = result.error.flatten().fieldErrors;

        return {
            status: "error",
            message: "لطفاً اطلاعات واردشده را بررسی کنید.",
            fieldErrors: {
                userName: errors.userName?.[0],
                password: errors.password?.[0],
            },
        };
    }

    const {userName: validateUserName, password: validatePassword} = result.data;

    try {
        await connectToMongo();

        // Find User
        const user = await User.findOne({userName: validateUserName}).select("+password");
        const hashedPassword = await bcrypt.compare(validatePassword, user.password);
        if (!user || !hashedPassword) {
            return {
                status: "error",
                message: "نام کاربری یا رمز عبور اشتباه است.",
                fieldErrors: {},
            };
        }

        const token = createToken(user._id);

        const cookiesStore = await cookies();
        cookiesStore.set("token", token, {
            path: "/",
            httpOnly: true,
            maxAge: 60 * 60 * 24 * 7,
        });

        return {
            status: "success",
            message: "ورود با موفقیت انجام شد.",
            fieldErrors: {},
        };
    } catch (error) {
        console.error("Login Error:", error);

        return {
            status: "error",
            message: "در ورود به حساب کاربری مشکلی رخ داد. لطفاً مجدداً تلاش کنید.",
            fieldErrors: {},
        };
    }

    redirect("/panel/all");
}
