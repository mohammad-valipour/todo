"use client";

import StatsGrid from "@/components/share/stats_grid";
import {getStats} from "@/constants/stats_constants";
import {useTodos} from "@/queries/todo_queries";

export default function StatsSection() {
    const {data = []} = useTodos();
    return <StatsGrid data={getStats(data)}/>;
}
