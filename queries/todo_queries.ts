"use client";

import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {createTodo, deleteTodo, getTodos, setTodoCompleted, updateTodo} from "@/services/todo_service";
import {TodoFormValuesType} from "@/types/todo_types";

export function useTodos() {
    return useQuery({queryKey: ["todos"], queryFn: () => getTodos()});
}

// بعد از هر تغییر، لیست دوباره گرفته می‌شود
function useTodoMutation<T>(mutationFn: (input: T) => Promise<void>) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn,
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["todos"]}),
        onError: () => window.alert("انجام نشد. دوباره تلاش کنید."),
    });
}

export const useSaveTodo = () =>
    useTodoMutation(({id, values}: { id?: string; values: TodoFormValuesType }) =>
        id ? updateTodo(id, values) : createTodo(values));

export const useToggleTodo = () =>
    useTodoMutation(({id, completed}: { id: string; completed: boolean }) => setTodoCompleted(id, completed));

export const useDeleteTodo = () => useTodoMutation((id: string) => deleteTodo(id));
