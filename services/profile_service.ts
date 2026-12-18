"use server";

import getUser from "@/lib/get_user";
import {userRepository} from "@/repositories/user_repository";
import {registerSchema} from "@/features/auth/register/validations/register_validator";

export async function getProfile() {
    const user = await getUser();
    if (!user) throw new Error("Unauthorized");

    return {
        firstName: user.firstName as string,
        lastName: user.lastName as string,
        userName: user.userName as string,
    };
}

export async function updateProfile(values: { firstName: string; lastName: string }) {
    const user = await getUser();
    if (!user) throw new Error("Unauthorized");

    const result = registerSchema.pick({firstName: true, lastName: true}).safeParse(values);
    if (!result.success) return {error: result.error.issues[0].message};

    await userRepository.update(user.id, result.data);
    return {error: null};
}
