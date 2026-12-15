import {StatsType} from "@/types/stats_types";
import {persianNumber} from "@/lib/persian_format";

interface StatsCardProps {
    item: StatsType;
}

export default function StatsCard({item}: StatsCardProps) {
    return (
        <article className="min-w-0 rounded-xl border border-border bg-surface p-3 sm:p-4">
            <div className="flex items-center gap-2">
                <div className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${item.tone}`}>
                    <item.icon size={19}/>
                </div>
                <p className="truncate text-xs sm:text-sm font-medium">{item.title}</p>
            </div>

            <p className="mt-3 text-xl sm:text-2xl font-bold tabular-nums">
                {persianNumber(item.count)}
            </p>

            <p className="mt-1 truncate text-[11px] sm:text-xs text-muted-foreground">
                {item.note}
            </p>
        </article>
    );
}
