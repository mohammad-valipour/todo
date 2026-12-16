"use client";

import {NAV_ITEMS} from "@/constants/nav_items_constants";
import Link from "next/link";
import isActive from "@/lib/isActive";
import {usePathname} from "next/navigation";

interface NavItemProps {
    showType: "mobile" | "desktop";
}

export default function NavItem({showType}: NavItemProps) {
    const pathname: string = usePathname();

    function renderItem() {
        switch (showType) {
            case "desktop":
                return (
                    <ul className="space-y-2">
                        {
                            NAV_ITEMS.map(item =>
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    className={`${isActive(item.href, pathname)
                                        ? "bg-accent font-semibold text-accent-foreground"
                                        : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"}
                                        flex h-11 items-center gap-3 rounded-lg px-3 py-6 text-sm`}
                                >
                                    <item.icon size={19} className="shrink-0"/>
                                    <span>{item.label}</span>
                                </Link>
                            )
                        }
                    </ul>
                );

            case "mobile":
                return (
                    <ul className="fixed inset-x-0 bottom-0 z-50  flex justify-around items-center p-2 border-t border-border rounded-xl bg-surface lg:hidden">
                        {
                            NAV_ITEMS.map(item =>
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    className={`${isActive(item.href, pathname)
                                        ? "bg-accent font-semibold text-accent-foreground"
                                        : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"}
                                        h-14 w-20 flex flex-col gap-1 justify-center items-center rounded-lg text-xs font-light text-nowrap p-3`}
                                >
                                    <item.icon size={19} className="shrink-0"/>
                                    <span>{item.label}</span>
                                </Link>
                            )
                        }
                    </ul>
                );
        }
    }

    return (
        <nav className="flex md:flex-col gap-1">
            {renderItem()}
        </nav>
    );
}