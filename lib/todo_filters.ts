import type {TodoType, TodoViewType} from "@/types/todo_types";

export function filterByView(todos: TodoType[], view: TodoViewType, today: string): TodoType[] {
    return todos.filter(todo => {
        if (view === "today") return todo.dueDate === today;
        if (view === "upcoming") return todo.dueDate > today;
        if (view === "overdue") return !todo.completed && todo.dueDate !== "" && todo.dueDate < today;
        if (view === "completed") return todo.completed;
        return true;
    });
}
