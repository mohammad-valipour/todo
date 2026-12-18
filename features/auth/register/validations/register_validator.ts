import {z} from "zod";

export const registerSchema = z.object({
    firstName: z
        .string()
        .trim()
        .min(3, {error: "نام باید حداقل 3 کاراکتر داشته باشد"}),
    lastName: z
        .string()
        .trim()
        .min(3, {error: "نام خانوادگی باید حداقل 3 کاراکتر داشته باشد"}),
    userName: z
        .string()
        .trim()
        .min(3, {error: "نام کاربری باید حداقل 3 کاراکتر داشته باشد"})
        .toLowerCase(),
    password: z
        .string()
        .min(8, {error: "رمز عبور باید حداقل 8 کاراکتر داشته باشد"}),
});
