import Profile from "@/components/share/profile";
import HeaderActions from "@/components/share/header_actions";

interface HeaderLayoutProps {
    fullName: string;
}

export default function HeaderLayout({fullName}: HeaderLayoutProps) {
    return (
        <header className="w-full h-fit flex justify-between items-center p-4 border-b border-border bg-surface">
            {/* Profile */}
            <Profile fullName={fullName}/>

            {/* Actions */}
            <HeaderActions/>
        </header>
    );
}