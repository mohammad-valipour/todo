"use client";

import {useState} from "react";
import TodoFormDialog from "@/components/share/todo_form_dialog";
import {useDeleteTodo, useToggleTodo} from "@/queries/todo_queries";
import {TodoType} from "@/types/todo_types";
import {CalendarDays, Check, Pencil, Trash2} from "lucide-react";
import {persianDate} from "@/lib/date_format";
import {PriorityBadge} from "@/components/share/priority_badge";

interface TodoItemCardProps {
    todo: TodoType;
}


export default function TodoItemCard({todo}: TodoItemCardProps) {
    const [editing, setEditing] = useState(false);
    const toggle = useToggleTodo();
    const remove = useDeleteTodo();

    return (
        <article
            className="flex items-start gap-3  border-b border-border p-4">

            <button
                type="button"
                aria-label="انجام شد"
                aria-pressed={todo.completed}
                disabled={toggle.isPending}
                onClick={() => toggle.mutate({id: todo.id, completed: !todo.completed})}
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
                    type="button"
                    aria-label="ویرایش"
                    onClick={() => setEditing(true)}
                    className="rounded-sm p-2 text-muted-foreground hover:bg-accent hover:text-primary">
                    <Pencil size={16}/>
                </button>

                <button
                    type="button"
                    aria-label="حذف"
                    disabled={remove.isPending}
                    onClick={() => {
                        if (window.confirm("این کار حذف شود؟")) remove.mutate(todo.id);
                    }}
                    className="rounded-sm p-2 text-muted-foreground hover:bg-danger-bg hover:text-danger">
                    <Trash2 size={16}/>
                </button>
            </div>

            {editing && <TodoFormDialog todo={todo} onClose={() => setEditing(false)}/>}
        </article>
    );
}
