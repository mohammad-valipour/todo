import AddTodoButton from "@/components/share/add_todo_button";
import StatsGrid from "@/components/share/stats_grid";
import {STATS_DATA} from "@/constants/stats_constants";
import {getTodayDate, persianDate} from "@/lib/date_format";

export default function TopbarLayout() {
    return (
        <section className="w-full px-6 py-3 space-y-6">

            <div className="flex justify-between items-center">
                <span className="text-2xl md:text-3xl font-semibold">خوش آمدید، محمد</span>
                <span className="text-xs md:text-sm font-normal text-primary">{persianDate(getTodayDate())}</span>
            </div>

            <div className="block md:hidden">
                <AddTodoButton/>
            </div>

            <StatsGrid data={STATS_DATA}/>
        </section>
    );
}