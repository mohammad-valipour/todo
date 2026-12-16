import TodoToolbar from "@/components/share/toolbar";
import TodoList from "@/components/share/todo_list";
import {TodosData} from "@/data/todos_data";
import SectionHeader from "@/components/share/section_header";
import {TodoType} from "@/types/todo_types";
import {getTodayDate} from "@/lib/date_format";

export default function TodayTodoTemplates() {
    const today = getTodayDate();
    const todayTodos: TodoType[] = TodosData.filter(item => item.dueDate === today);

    return (
        <main
            className="w-full bg-surface rounded-xl border border-border flex flex-col justify-between items-start gap-4 p-4">
            <SectionHeader title="کارهای امروز" count={todayTodos.length}/>
            <TodoToolbar/>
            <TodoList data={todayTodos}/>
        </main>
    );
}
