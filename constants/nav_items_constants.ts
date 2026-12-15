import {NavItemType} from "@/types/nav_item_types";
import {ROUTES} from "@/constants/routes_constants";
import {CalendarDays, CheckCircle2, Clock3, LayoutDashboard, AlertCircle} from "lucide-react";

export const NAV_ITEMS: NavItemType[] = [
    {
        id: "all",
        label: "همه کارها",
        icon: LayoutDashboard,
        href: ROUTES.ALL,
        count: 10,
    },
    {
        id: "today",
        label: "امروز",
        icon: CalendarDays,
        href: ROUTES.TODAY,
    },
    {
        id: "upcoming",
        label: "برنامه آینده",
        icon: Clock3,
        href: ROUTES.UPCOMING,
    },
    {
        id: "overdue",
        label: "عقب‌افتاده",
        icon: AlertCircle,
        href: ROUTES.OVERDUE,
        count: 2,
    },
    {
        id: "completed",
        label: "انجام‌شده‌ها",
        icon: CheckCircle2,
        href: ROUTES.COMPLETED,
        count: 8,
    },
];