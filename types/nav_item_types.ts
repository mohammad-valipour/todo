import type {LucideIcon} from "lucide-react";

export interface NavItemType {
    id: string;
    label: string;
    href: string;
    icon: LucideIcon;
    count?: number;
}