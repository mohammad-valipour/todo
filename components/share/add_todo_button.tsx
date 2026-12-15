import {Plus} from "lucide-react";

export default function AddTodoButton() {
    return (
        <button
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-6 text-sm font-semibold text-primary-foreground hover:bg-primary-hover cursor-pointer"
        >
            <Plus size={19} strokeWidth={2.5}/>
            <span>کار جدید</span>
        </button>
    );
}

