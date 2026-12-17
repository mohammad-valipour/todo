import { z } from "zod";

export const loginSchema = z.object({
    userName: z
        .string()
        .trim()
        .min(1, { error: "نام کاربری را وارد کنید." })
        .toLowerCase(),

    password: z
        .string()
        .min(1, { error: "رمز عبور را وارد کنید." }),
});