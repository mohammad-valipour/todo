"use client";

import {useState} from "react";
import {Plus} from "lucide-react";
import TodoFormDialog from "@/components/share/todo_form_dialog";

export default function AddTodoButton() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-6 text-sm font-semibold text-primary-foreground hover:bg-primary-hover cursor-pointer"
            >
                <Plus size={19} strokeWidth={2.5}/>
                <span>کار جدید</span>
            </button>
            {
                open &&
                <TodoFormDialog
                    onClose={() => setOpen(false)}
                />
            }
        </>
    );
}
