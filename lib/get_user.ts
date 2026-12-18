import { cookies } from "next/headers";
import { io } from "next/cache";
import jwt from "jsonwebtoken";

import { connectToMongo } from "@/database/mongodb";
import User from "@/schemas/user_schema";

export default async function getUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) return null;

    try {
        // جلوگیری از اجرای Date.now در زمان prerender
        await io();

        const payload = jwt.verify(
            token,
            process.env.JWT_SECRET!
        ) as jwt.JwtPayload;

        if (!payload.userID) return null;

        await connectToMongo();

        return await User.findById(payload.userID);

    } catch {
        return null;
    }
}