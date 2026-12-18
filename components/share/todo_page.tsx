"use client";

import {useState} from "react";
import SectionHeader from "@/components/share/section_header";
import TodoToolbar, {PriorityFilter, SortOrder} from "@/components/share/toolbar";
import TodoList from "@/components/share/todo_list";
import {useTodos} from "@/queries/todo_queries";
import {getTodayDate} from "@/lib/date_format";
import {filterByView} from "@/lib/todo_filters";
import {TodoViewType} from "@/types/todo_types";

export default function TodoPage({view, title}: { view: TodoViewType; title: string }) {
    const {data = [], isPending, isError} = useTodos();
    const [search, setSearch] = useState("");
    const [priority, setPriority] = useState<PriorityFilter>("all");
    const [sort, setSort] = useState<SortOrder>("newest");

    const todos = filterByView(data, view, getTodayDate())
        .filter(todo => priority === "all" || todo.priority === priority)
        .filter(todo => `${todo.title} ${todo.description}`.toLowerCase().includes(search.trim().toLowerCase()))
        .sort((a, b) => {
            if (sort === "oldest") return a.createdAt.localeCompare(b.createdAt);
            // کارهای بدون تاریخ آخر لیست
            if (sort === "dueDate") return (a.dueDate || "9999").localeCompare(b.dueDate || "9999");
            return b.createdAt.localeCompare(a.createdAt);
        });

    return (
        <main className="w-full bg-surface rounded-xl border border-border flex flex-col items-start gap-4 p-4">
            <SectionHeader title={title} count={todos.length}/>
            <TodoToolbar search={search} onSearchChange={setSearch}
                         priority={priority} onPriorityChange={setPriority}
                         sort={sort} onSortChange={setSort}/>

            {isPending ? <p>در حال بارگذاری...</p>
                : isError ? <p role="alert" className="text-danger">دریافت کارها ناموفق بود.</p>
                    : todos.length === 0 ? <p className="text-sm text-muted-foreground">کاری پیدا نشد.</p>
                        : <TodoList data={todos}/>}
        </main>
    );
}
