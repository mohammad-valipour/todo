
import { Check } from "lucide-react";
import TodoToolbar from "@/components/share/toolbar";
import TodoList from "@/components/share/todo_list";
import {TodosData} from "@/data/todos_data";

export default function AllTodoTemplates() {
    return (
        <main className="w-full bg-surface rounded-xl border border-border flex flex-col justify-between items-start gap-4 p-4">
            {/* */}
            <section className="w-full flex justify-between items-center">
                <div className="flex flex-col justify-center items-start gap-1">
                    <span className="text-base font-bold text-foreground">همه کارها</span>
                    <span className="text-xs font-normal text-muted-foreground">8 کار در این فهرست</span>
                </div>

                <Check className="size-11 text-primary bg-primary/5 rounded-lg p-2.5" />
            </section>
            
            {/* */}
            <TodoToolbar />

            {/* */}
            <TodoList data={TodosData}/>
        </main>
    );
}
