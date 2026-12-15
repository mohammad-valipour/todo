import type {StatsType} from "@/types/stats_types";
import StatsCard from "@/components/share/stats_card";

interface StatsGridProps {
    data: StatsType[];
}

export default function StatsGrid({data}: StatsGridProps) {
    return (
        <section className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
            {
                data.map(item =>
                    <StatsCard key={item.key} item={item}/>
                )
            }
        </section>
    );
}
