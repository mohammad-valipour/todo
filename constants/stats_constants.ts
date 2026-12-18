import {StatsType} from "@/types/stats_types";
import {AlertCircle, CheckCircle2, Clock3, ListTodo} from "lucide-react";
import {getTodayDate} from "@/lib/date_format";
import {filterByView} from "@/lib/todo_filters";
import {TodoType} from "@/types/todo_types";

export function getStats(todos: TodoType[]): StatsType[] {
    const today = getTodayDate();
    const completed = filterByView(todos, "completed", today).length;

    return [
        {
            key: "total",
            title: "کل وظایف",
            icon: ListTodo,
            tone: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400",
            note: "مجموع وظایف ثبت‌شده",
            count: todos.length,
        },
        {
            key: "completed",
            title: "تکمیل‌شده",
            icon: CheckCircle2,
            tone: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
            note: "وظایف انجام‌شده",
            count: completed,
        },
        {
            key: "pending",
            title: "در حال انجام",
            icon: Clock3,
            tone: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
            note: "وظایف در دست اقدام",
            count: todos.length - completed,
        },
        {
            key: "overdue",
            title: "عقب‌افتاده",
            icon: AlertCircle,
            tone: "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400",
            note: "وظایف نیازمند پیگیری",
            count: filterByView(todos, "overdue", today).length,
        },
    ];
}
