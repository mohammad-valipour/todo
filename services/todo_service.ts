"use server";

import {z} from "zod";
import getUser from "@/lib/get_user";
import {todoRepository} from "@/repositories/todo_repository";
import {todoSchema, todoIdSchema} from "@/features/panel/validations/todo_validator";
import {TodoFormValuesType, TodoType} from "@/types/todo_types";

async function requireUserId(): Promise<string> {
    const user = await getUser();
    if (!user) throw new Error("Unauthorized");
    return user.id;
}

export async function getTodos(): Promise<TodoType[]> {
    const todos = await todoRepository.findAll(await requireUserId());

    // فقط آبجکت ساده می‌تواند از سرور به کلاینت برود
    return todos.map(todo => ({
        id: todo.id,
        title: todo.title,
        description: todo.description,
        completed: todo.completed,
        priority: todo.priority,
        dueDate: todo.dueDate,
        category: todo.category,
        createdAt: todo.createdAt.toISOString(),
    }));
}

export async function createTodo(values: TodoFormValuesType) {
    const userId = await requireUserId();
    await todoRepository.create(userId, todoSchema.parse(values));
}

export async function updateTodo(id: string, values: TodoFormValuesType) {
    const userId = await requireUserId();
    await todoRepository.update(userId, todoIdSchema.parse(id), todoSchema.parse(values));
}

export async function setTodoCompleted(id: string, completed: boolean) {
    const userId = await requireUserId();
    await todoRepository.update(userId, todoIdSchema.parse(id), {completed: z.boolean().parse(completed)});
}

export async function deleteTodo(id: string) {
    const userId = await requireUserId();
    await todoRepository.remove(userId, todoIdSchema.parse(id));
}
