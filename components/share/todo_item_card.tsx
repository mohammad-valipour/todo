import {TodoType} from "@/types/todo_types";
import {CalendarDays, Check, Pencil, Trash2} from "lucide-react";
import {persianDate} from "@/lib/persian_format";
import {PriorityBadge} from "@/components/share/priority_badge";

interface TodoItemCardProps {
    todo: TodoType;
}


export default function TodoItemCard({todo}: TodoItemCardProps) {
    return (
        <article
            className="flex items-start gap-3  border-b border-border p-4">

            <button
                className={`${todo.completed
                    ? "border-success bg-success text-white"
                    : "border-border-strong bg-surface hover:border-primary hover:bg-accent"
                } flex size-5 shrink-0 items-center justify-center rounded-xs border`}
            >
                {todo.completed && <Check size={14} strokeWidth={3}/>}
            </button>

            <div className="min-w-0 flex-1 space-y-2">
                <h3
                    className={`${todo.completed
                        ? "text-muted-foreground line-through"
                        : "text-foreground"
                    } text-sm font-semibold`}
                >
                    {todo.title}
                </h3>

                {
                    todo.description &&
                    <p className="text-xs leading-6 text-muted-foreground">
                        {todo.description}
                    </p>
                }

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="rounded-sm bg-surface-muted px-2.5 py-1">
                        {todo.category || "بدون دسته‌بندی"}
                    </span>

                    <span className="inline-flex items-center gap-1">
                        <CalendarDays size={14}/>
                        {persianDate(todo.dueDate)}
                    </span>

                    <PriorityBadge priority={todo.priority}/>
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
                <button
                    className="rounded-sm p-2 text-muted-foreground hover:bg-accent hover:text-primary">
                    <Pencil size={16}/>
                </button>

                <button
                    className="rounded-sm p-2 text-muted-foreground hover:bg-danger-bg hover:text-danger">
                    <Trash2 size={16}/>
                </button>
            </div>
        </article>
    );
}