
"use client";

import { ArrowDownUp, Search, SlidersHorizontal, X } from "lucide-react";
import { PriorityType } from "@/types/todo_types";

export type PriorityFilter = "all" | PriorityType;
export type SortOrder = "newest" | "oldest" | "dueDate";

interface TodoToolbarProps {
    search?: string;
    onSearchChange?: (value: string) => void;
    priority?: PriorityFilter;
    onPriorityChange?: (value: PriorityFilter) => void;
    sort?: SortOrder;
    onSortChange?: (value: SortOrder) => void;
}

export default function TodoToolbar({
                                        search = "",
                                        onSearchChange,
                                        priority = "all",
                                        onPriorityChange,
                                        sort = "newest",
                                        onSortChange,
                                    }: TodoToolbarProps) {
    const controlClass =
        "h-10 w-full flex items-center gap-2 rounded-sm border border-border bg-surface px-3 text-sm text-foreground outline-none";
    return (
        <div className="w-full flex flex-col md:flex-row gap-3">
            {/* Search */}
            <label className={controlClass}>
                <Search size={18} className="shrink-0 text-muted-foreground" />
                <input
                    value={search}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    placeholder="جست‌وجو در کارها..."
                    aria-label="جست‌وجوی کارها"
                    className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-placeholder"
                />
                {search && (
                    <button
                        type="button"
                        onClick={() => onSearchChange?.("")}
                        aria-label="پاک کردن جست‌وجو"
                        className="text-muted-foreground hover:text-foreground"
                    >
                        <X size={16} />
                    </button>
                )}
            </label>

            {/* Filters */}
            <div className="flex gap-2 text-muted-foreground">
                <label className={controlClass}>
                    <SlidersHorizontal size={16} className="shrink-0 " />
                    <select
                        value={priority}
                        onChange={(e) => onPriorityChange?.(e.target.value as PriorityFilter)}
                        aria-label="فیلتر اولویت"
                        className="min-w-0 flex-1 cursor-pointer bg-transparent outline-none"
                    >
                        <option value="all">همه اولویت‌ها</option>
                        <option value="high">اولویت زیاد</option>
                        <option value="medium">اولویت متوسط</option>
                        <option value="low">اولویت کم</option>
                    </select>
                </label>

                <label className={controlClass}>
                    <ArrowDownUp size={16} className="shrink-0 text-muted-foreground" />
                    <select
                        value={sort}
                        onChange={(e) => onSortChange?.(e.target.value as SortOrder)}
                        aria-label="مرتب‌سازی کارها"
                        className="min-w-0 flex-1 cursor-pointer bg-transparent outline-none"
                    >
                        <option value="newest">جدیدترین</option>
                        <option value="oldest">قدیمی‌ترین</option>
                        <option value="dueDate">نزدیک‌ترین موعد</option>
                    </select>
                </label>
            </div>
        </div>
    );
}
