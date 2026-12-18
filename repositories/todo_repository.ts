import {connectToMongo} from "@/database/mongodb";
import Todo from "@/schemas/todo_schema";
import {TodoFormValuesType} from "@/types/todo_types";

// همه‌ی کوئری‌ها userId دارند تا هیچ‌کس به کار دیگران دسترسی نداشته باشد
export const todoRepository = {
    async findAll(userId: string) {
        await connectToMongo();
        return Todo.find({userId}).sort({createdAt: -1});
    },

    async create(userId: string, data: TodoFormValuesType) {
        await connectToMongo();
        return Todo.create({...data, userId});
    },

    async update(userId: string, id: string, data: Partial<TodoFormValuesType> & { completed?: boolean }) {
        await connectToMongo();
        return Todo.findOneAndUpdate({_id: id, userId}, data);
    },

    async remove(userId: string, id: string) {
        await connectToMongo();
        return Todo.findOneAndDelete({_id: id, userId});
    },
};
