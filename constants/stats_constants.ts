import {StatsType} from "@/types/stats_types";
import {AlertCircle, CheckCircle2, Clock3, ListTodo} from "lucide-react";
import {getTodayDate} from "@/lib/date_format";
import {TodosData} from "@/data/todos_data";

const today = getTodayDate();
const allTodo = TodosData;
const completedTodo = allTodo.filter(item => item.completed);
const upcomingTodo = allTodo.filter(item => item.dueDate > today);
const overdueTodo = allTodo.filter(item => (!item.completed && item.dueDate) < today);

export const STATS_DATA: StatsType[] = [
    {
        key: "total",
        title: "کل وظایف",
        icon: ListTodo,
        tone: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400",
        note: "مجموع وظایف ثبت‌شده",
        count: allTodo.length,
    },
    {
        key: "completed",
        title: "تکمیل‌شده",
        icon: CheckCircle2,
        tone: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
        note: "وظایف انجام‌شده",
        count: completedTodo.length,
    },
    {
        key: "pending",
        title: "در حال انجام",
        icon: Clock3,
        tone: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
        note: "وظایف در دست اقدام",
        count: upcomingTodo.length,
    },
    {
        key: "overdue",
        title: "عقب‌افتاده",
        icon: AlertCircle,
        tone: "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400",
        note: "وظایف نیازمند پیگیری",
        count: overdueTodo.length,
    },
];