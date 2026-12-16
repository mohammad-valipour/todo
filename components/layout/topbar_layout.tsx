import AddTodoButton from "@/components/share/add_todo_button";
import StatsGrid from "@/components/share/stats_grid";
import {STATS_DATA} from "@/constants/stats_constants";

export default function TopbarLayout() {
    return (
        <section className="fixed top-24 left-0 right-0 md:left-0 md:right-70 z-50 px-6 py-3 space-y-6">

            <div className="flex justify-between items-center">
                <span className="text-2xl md:text-3xl font-semibold">خوش آمدید، محمد</span>
                <span className="text-xs md:text-sm font-normal text-primary">سه شنبه 24 آذر</span>
            </div>

            <div className="block md:hidden">
                <AddTodoButton/>
            </div>

            <StatsGrid data={STATS_DATA}/>
        </section>
    );
}