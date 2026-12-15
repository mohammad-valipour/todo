
import Link from "next/link";
import { CheckCheck } from "lucide-react";

interface LogoProps {
    showName?: boolean;
}

export default function Logo({ showName = true }: LogoProps) {
    return (
        <Link
            href="/"
            aria-label="کارا؛ صفحه اصلی"
            className="inline-flex items-center gap-2.5"
        >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <CheckCheck size={22} strokeWidth={2.6} />
      </span>

            {showName && (
                <span className="text-xl font-extrabold tracking-tight text-foreground">
          کارا
        </span>
            )}
        </Link>
    );
}
