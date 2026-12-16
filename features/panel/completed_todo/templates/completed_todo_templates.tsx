import TodoToolbar from "@/components/share/toolbar";
import TodoList from "@/components/share/todo_list";
import {TodosData} from "@/data/todos_data";
import SectionHeader from "@/components/share/section_header";
import {TodoType} from "@/types/todo_types";

export default function CompletedTodoTemplates() {
    const todos: TodoType[] = TodosData.filter(item => item.completed);

    return (
        <main
            className="w-full bg-surface rounded-xl border border-border flex flex-col justify-between items-start gap-4 p-4">
            <SectionHeader title="کارهای انجام‌شده" count={todos.length}/>
            <TodoToolbar/>
            <TodoList data={todos}/>
        </main>
    );
}
