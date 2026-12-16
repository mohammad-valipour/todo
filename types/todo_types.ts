export type PriorityType = "low" | "medium" | "high";

export interface TodoType {
    id: string;
    title: string;
    description: string;
    completed: boolean;
    priority: PriorityType;
    dueDate: string;
    category: string;
    createdAt: string;
}

export type TodoViewType = "all" | "today" | "upcoming" | "overdue" | "completed";

export interface TodoFormValuesType {
    title: string;
    description: string;
    priority: PriorityType;
    dueDate: string;
    category: string;
}