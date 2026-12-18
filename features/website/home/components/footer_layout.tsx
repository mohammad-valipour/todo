import Logo from "@/components/share/logo";

export default function LandingFooter() {
    return (
        <footer className="border-t border-border bg-surface px-4 py-6">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
                <Logo/>
                <p className="text-xs text-muted-foreground">
                    © ۲۰۲۶ کارا | تمامی حقوق محفوظ است.
                </p>
            </div>
        </footer>
    );
}