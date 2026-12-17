import * as mongoose from "mongoose";
import {UserType} from "@/types/user_types";

const userSchema = new mongoose.Schema<UserType>(
    {
        firstName: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
        },
        lastName: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
        },
        userName: {
            type: String,
            required: true,
            trim: true,
            unique: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: true,
            minlength: 8,
            select: false,
        }
    },
    {
        timestamps: true,
    });

const User = mongoose.models.User || mongoose.model<UserType>("User", userSchema);

export default User;