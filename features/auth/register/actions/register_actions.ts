"use server";

import {registerSchema} from "@/features/auth/register/validations/register_validator";
import {connectToMongo} from "@/database/mongodb";
import User from "@/schemas/user_schema";
import bcrypt from "bcrypt";
import createToken from "@/lib/create_token";
import {cookies} from "next/headers";
import {redirect} from "next/navigation";

export async function registerActions(formData: FormData) {

    const firstName = formData.get("firstName");
    const lastName = formData.get("lastName");
    const userName = formData.get("userName");
    const password = formData.get("password");

    // Validate Form Data
    const result = registerSchema.safeParse({
        firstName: firstName,
        lastName: lastName,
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
                firstName: errors.firstName?.[0],
                lastName: errors.lastName?.[0],
                userName: errors.userName?.[0],
                password: errors.password?.[0],
            },
        };
    }

    // Get Validated Data
    const {
        firstName: validateFirstName,
        lastName: validateLastName,
        userName: validateUserName,
        password: validatePassword,
    } = result.data;

    try {

        await connectToMongo();

        // Check Existing User
        const existingUser = await User.findOne({
            userName: validateUserName,
        });

        if (existingUser) {
            return {
                status: "error",
                message: "این نام کاربری قبلاً ثبت شده است.",
                fieldErrors: {
                    userName: "این نام کاربری قبلاً استفاده شده است.",
                },
            };
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(validatePassword, 12);

        // Create User
        const user = await User.create({
            firstName: validateFirstName,
            lastName: validateLastName,
            userName: validateUserName,
            password: hashedPassword,
        });

        const token = createToken(user._id);

        const cookiesStore = await cookies();
        cookiesStore.set("token", token, {
            path: "/",
            httpOnly: true,
            maxAge: 60 * 60 * 24 * 7,
        })
        return {
            status: "success",
            message: "حساب کاربری شما با موفقیت ایجاد شد.",
            fieldErrors: {},
        };

    } catch (error) {

        // Handle Duplicate Username
        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === 11000
        ) {
            return {
                status: "error",
                message: "این نام کاربری قبلاً ثبت شده است.",
                fieldErrors: {
                    userName: "این نام کاربری قبلاً استفاده شده است.",
                },
            };
        }

        console.error("Register Error:", error);

        return {
            status: "error",
            message: "در ثبت‌نام مشکلی رخ داد. لطفاً مجدداً تلاش کنید.",
            fieldErrors: {},
        };
    }

    redirect("/panel/all");
}