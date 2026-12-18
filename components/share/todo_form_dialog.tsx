"use client";

import {CATEGORIES} from "@/constants/category_constants";
import {useSaveTodo} from "@/queries/todo_queries";
import {TodoFormValuesType, TodoType} from "@/types/todo_types";

const inputClassName = "w-full rounded-lg border border-border bg-input px-3 py-2 text-sm";

// بدون todo یعنی افزودن، با todo یعنی ویرایش
export default function TodoFormDialog({todo, onClose}: { todo?: TodoType; onClose: () => void }) {
    const {mutate, isPending} = useSaveTodo();

    return (
        <dialog
            ref={element => {
                if (element && !element.open) element.showModal();
            }}
            onClose={onClose}
            className="m-auto w-[90vw] max-w-md rounded-2xl border border-border bg-surface p-5 text-foreground backdrop:bg-black/50"
        >
            <form
                className="space-y-3"
                onSubmit={event => {
                    event.preventDefault();
                    const values = Object.fromEntries(new FormData(event.currentTarget)) as unknown as TodoFormValuesType;
                    mutate({id: todo?.id, values}, {onSuccess: onClose});
                }}
            >
                <h2 className="font-bold">{todo ? "ویرایش کار" : "کار جدید"}</h2>

                <input name="title" defaultValue={todo?.title} placeholder="عنوان" aria-label="عنوان"
                       required pattern=".*\S.*" maxLength={100} className={inputClassName}/>

                <textarea name="description" defaultValue={todo?.description} placeholder="توضیحات"
                          aria-label="توضیحات" maxLength={500} className={inputClassName}/>

                <select name="priority" defaultValue={todo?.priority ?? "medium"} aria-label="اولویت"
                        className={inputClassName}>
                    <option value="low">اولویت کم</option>
                    <option value="medium">اولویت متوسط</option>
                    <option value="high">اولویت زیاد</option>
                </select>

                <select name="category" defaultValue={todo?.category ?? ""} aria-label="دسته‌بندی"
                        className={inputClassName}>
                    <option value="">بدون دسته‌بندی</option>
                    {CATEGORIES.map(category => <option key={category}>{category}</option>)}
                </select>

                <input name="dueDate" type="date" defaultValue={todo?.dueDate} aria-label="موعد"
                       className={inputClassName}/>

                <div className="flex gap-2">
                    <button disabled={isPending}
                            className="flex-1 rounded-lg bg-primary py-2 text-sm font-semibold text-primary-foreground">
                        {isPending ? "در حال ذخیره..." : "ذخیره"}
                    </button>
                    <button type="button" onClick={onClose}
                            className="flex-1 rounded-lg border border-border py-2 text-sm">
                        انصراف
                    </button>
                </div>
            </form>
        </dialog>
    );
}
