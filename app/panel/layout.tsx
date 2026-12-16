import SidebarLayout from "@/components/layout/sidebar_layout";
import HeaderLayout from "@/components/layout/header_layout";
import TopbarLayout from "@/components/layout/topbar_layout";

interface PanelLayoutProps {
    children: React.ReactNode;
}

export default function PanelLayout({children}: PanelLayoutProps) {
    return (
        <div className="flex min-h-screen bg-background">
            <SidebarLayout/>

            <main className="min-w-0 flex-1">
                <HeaderLayout/>
                <TopbarLayout/>
                <section className="px-6 mb-24 lg:mt-4">
                    {children}
                </section>
            </main>
        </div>
    );
}

