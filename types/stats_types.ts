import {LucideIcon} from "lucide-react";

export interface StatsType {
    key: "total" | "completed" | "pending" | "overdue";
    title: string;
    icon: LucideIcon;
    tone: string;
    note: string;
    count: number;
}