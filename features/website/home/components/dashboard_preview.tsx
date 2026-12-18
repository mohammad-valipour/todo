import {Check, CheckCircle2, ListTodo} from "lucide-react";
import {SAMPLE_TODOS} from "@/features/website/home/data/home_data";

export default function DashboardPreview() {
    return (
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-lg sm:p-6">

            {/* Header */}
            <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                    <h2 className="font-bold">فضای کاری من</h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                        برنامه امروز
                    </p>
                </div>

                <ListTodo className="text-primary" size={24}/>
            </div>

            {/* Progress */}
            <div className="mt-5 rounded-xl bg-primary p-5 text-primary-foreground">
                <p className="text-sm">روز خوبی داشته باشی!</p>

                <h3 className="mt-2 text-lg font-bold">
                    امروز وقت پیشرفت کردنه
                </h3>

                <div className="mt-5 flex justify-between text-xs">
                    <span>پیشرفت امروز</span>
                    <span>۳۳٪</span>
                </div>

                <div className="mt-2 h-2 rounded-full bg-white/25">
                    <div className="h-full w-1/3 rounded-full bg-white"/>
                </div>
            </div>

            {/* Statistics */}
            <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border p-3">
                    <ListTodo size={18} className="text-primary"/>
                    <p className="mt-2 text-xl font-bold">۱۲</p>
                    <span className="text-xs text-muted-foreground">
                        کل کارها
                    </span>
                </div>

                <div className="rounded-lg border border-border p-3">
                    <CheckCircle2 size={18} className="text-success"/>
                    <p className="mt-2 text-xl font-bold">۴</p>
                    <span className="text-xs text-muted-foreground">
                        انجام‌شده
                    </span>
                </div>
            </div>

            <div className="mt-5">
                <h3 className="mb-3 text-sm font-bold">
                    کارهای امروز
                </h3>

                <div className="space-y-2">
                    {
                        SAMPLE_TODOS.map(item =>
                            <div
                                key={item.id}
                                className="flex items-center gap-3 rounded-lg border border-border p-3"
                            >
                                <div
                                    className={`flex size-5 shrink-0 items-center justify-center rounded border ${
                                        item.completed
                                            ? "border-success bg-success text-white"
                                            : "border-border-strong"
                                    }`}
                                >
                                    {item.completed && <Check size={13}/>}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-semibold">
                                        {item.title}
                                    </p>

                                    <p className="mt-1 text-[11px] text-muted-foreground">
                                        {item.category}
                                    </p>
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    );
}