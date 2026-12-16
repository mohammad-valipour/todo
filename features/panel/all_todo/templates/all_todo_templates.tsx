import TodoToolbar from "@/components/share/toolbar";
import TodoList from "@/components/share/todo_list";
import {TodosData} from "@/data/todos_data";
import SectionHeader from "@/components/share/section_header";

export default function AllTodoTemplates() {
    return (
        <main className="w-full bg-surface rounded-xl border border-border flex flex-col justify-between items-start gap-4 p-4">
            <SectionHeader title="همه کار ها" count={TodosData.length}/>
            <TodoToolbar />
            <TodoList data={TodosData}/>
        </main>
    );
}
