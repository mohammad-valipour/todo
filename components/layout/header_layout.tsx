import Profile from "@/components/share/profile";
import HeaderActions from "@/components/share/header_actions";

export default function HeaderLayout() {
    return (
        <header className="fixed top-0 left-0 right-0 md:right-70 md:left-0 h-fit flex justify-between items-center p-4 border-b border-border bg-surface">
            {/* Profile */}
            <Profile/>

            {/* Actions */}
            <HeaderActions/>
        </header>
    );
}