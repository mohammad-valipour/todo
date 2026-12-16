import {Check} from "lucide-react";
import {persianNumber} from "@/lib/persian_format";

interface SectionHeaderProps {
    title: string;
    count: number;
}

export default function SectionHeader({title, count}: SectionHeaderProps) {
    return (
        <section className="w-full flex justify-between items-center">
            <div className="flex flex-col justify-center items-start gap-1">
                <span className="text-base font-bold text-foreground">{title}</span>
                <span className="text-xs font-normal text-muted-foreground">
                    {persianNumber(count)} {" "}
                    کار در این فهرست
                </span>
            </div>

            <Check className="size-11 text-primary bg-primary/5 rounded-lg p-2.5"/>
        </section>
    );
}