import {connectToMongo} from "@/database/mongodb";
import User from "@/schemas/user_schema";
import {UserType} from "@/types/user_types";

export const userRepository = {
    async findUserName(userName: string) {
        await connectToMongo();
        return User.findOne({userName}).select("+password");
    },

    async findById(id: string) {
        await connectToMongo();
        return User.findById(id);
    },

    async create(data: UserType) {
        await connectToMongo();
        return User.create(data);
    },

    async update(id: string, data: Pick<UserType, "firstName" | "lastName">) {
        await connectToMongo();
        return User.findByIdAndUpdate(id, data);
    }
}
