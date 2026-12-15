import Logo from "@/components/share/logo";
import {
    ListTodo,
    LogOut,
    Plus,
} from "lucide-react";
import NavItem from "@/components/share/nav_item";

export default function SidebarLayout() {
    return (
        <>
            <aside className="hidden md:flex flex-col sticky top-0 w-70 h-dvh shrink-0 border-l border-border bg-surface p-4">
                {/* Header */}
                <div className="flex h-19 shrink-0 items-center justify-between border-b border-border">
                    <Logo/>
                </div>

                {/* Create Task */}
                <div className="mt-6">
                    <button
                        className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-6 text-sm font-semibold text-primary-foreground hover:bg-primary-hover cursor-pointer"
                    >
                        <Plus size={19} strokeWidth={2.5}/>
                        <span>کار جدید</span>
                    </button>
                </div>

                {/* Navigation */}
                <section className="mt-8 flex-1 overflow-y-auto">
                    <p className="mb-3 px-3 text-xs font-medium text-muted-foreground">
                        فضای کاری
                    </p>

                    <NavItem showType="desktop"/>

                    {/* Productivity Card */}
                    <div className="mt-8 rounded-lg border border-border bg-surface-muted/70 p-4">
                        <div
                            className="mb-3 flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <ListTodo size={19}/>
                        </div>

                        <strong className="block text-sm font-semibold text-foreground">
                            قدم‌های کوچک، نتیجه‌های بزرگ
                        </strong>

                        <p className="mt-2 text-xs leading-6 text-muted-foreground">
                            هر روز فقط روی چند کار مهم تمرکز کن.
                        </p>
                    </div>
                </section>

                {/* Footer */}
                <button
                    className="mt-2 h-10 w-full flex items-center gap-3 rounded-lg px-3 py-6 text-sm transition-colors hover:bg-danger-bg text-danger cursor-pointer"
                >
                    <LogOut size={18}/>
                    <span>خروج از حساب</span>
                </button>
            </aside>

            <NavItem showType="mobile"/>
        </>
    );
}
