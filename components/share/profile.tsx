import Link from "next/link";
import {ROUTES} from "@/constants/routes_constants";

export default function Profile({fullName}: { fullName: string }) {
    return (
        <Link href={ROUTES.PROFILE} className="flex justify-center items-center gap-4">
            <span aria-hidden
                  className="flex size-14 items-center justify-center rounded-lg border border-primary bg-accent text-xl font-bold text-accent-foreground">
                {fullName.charAt(0)}
            </span>

            <span className="flex flex-col justify-center items-start">
                <span className="font-normal">{fullName}</span>
                <span className="text-muted-foreground text-xs">حساب شخصی</span>
            </span>
        </Link>
    );
}
