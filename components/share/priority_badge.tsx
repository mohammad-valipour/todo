import {PriorityType} from "@/types/todo_types";

const labels: Record<PriorityType, string> = {
    low: "کم",
    medium: "متوسط",
    high: "زیاد",
};

export function PriorityBadge({priority}: { priority: PriorityType }) {
    const styles: Record<PriorityType, string> = {
        low: "bg-success-bg text-success",
        medium: "bg-warning-bg text-warning",
        high: "bg-danger-bg text-danger",
    };

    return (
        <span
            className={`${styles[priority]} rounded-sm px-2.5 py-1 text-xs font-medium`}
        >
            {labels[priority]}
        </span>
    );
}