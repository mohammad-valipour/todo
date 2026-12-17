import jwt from "jsonwebtoken";

export default function createToken(userID: string): string {
    return jwt.sign(
        {userID},
        process.env.JWT_SECRET!,
        {expiresIn: "7d"}
    );
}