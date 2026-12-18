import {cookies} from "next/headers";
import createToken from "@/lib/create_token";

export async function setSession(userId: string) {
    const cookieStore = await cookies();
    cookieStore.set("token", createToken(userId), {
        path: "/",
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7,
    });
}
