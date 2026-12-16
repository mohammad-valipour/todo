import {TodoType} from "@/types/todo_types";
import TodoItemCard from "@/components/share/todo_item_card";

interface TodoListProps {
    data: TodoType[];
}

export default function TodoList({data}: TodoListProps) {
    return (
        <section className="w-full flex flex-col gap-2">
            {
                data.map(item =>
                    <TodoItemCard key={item.id} todo={item}/>
                )
            }
        </section>
    );
}