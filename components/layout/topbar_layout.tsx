import AddTodoButton from "@/components/share/add_todo_button";
import {getTodayDate, persianDate} from "@/lib/date_format";
import StatsSection from "@/components/share/stats_section";

export default function TopbarLayout({firstName}: { firstName: string }) {
    return (
        <section className="w-full px-6 py-3 space-y-6">

            <div className="flex justify-between items-center">
                <span className="text-2xl md:text-3xl font-semibold">خوش آمدید، {firstName}</span>
                <span className="text-xs md:text-sm font-normal text-primary">{persianDate(getTodayDate())}</span>
            </div>

            <div className="block lg:hidden">
                <AddTodoButton/>
            </div>

            <StatsSection/>
        </section>
    );
}