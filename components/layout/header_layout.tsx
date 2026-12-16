import Profile from "@/components/share/profile";
import HeaderActions from "@/components/share/header_actions";

export default function HeaderLayout() {
    return (
        <header className="w-full h-fit flex justify-between items-center p-4 border-b border-border bg-surface">
            {/* Profile */}
            <Profile/>

            {/* Actions */}
            <HeaderActions/>
        </header>
    );
}