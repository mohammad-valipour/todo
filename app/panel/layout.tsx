import getUser from "@/lib/get_user";
import {redirect} from "next/navigation";
import SidebarLayout from "@/components/layout/sidebar_layout";
import HeaderLayout from "@/components/layout/header_layout";
import TopbarLayout from "@/components/layout/topbar_layout";
import {ReactNode, Suspense} from "react";

interface PanelLayoutProps {
    children: ReactNode;
}

async function Panel({children}: PanelLayoutProps) {
    const user = await getUser();
    if (!user) redirect("/login");

    return (
        <div className="flex w-full min-h-screen bg-background">
            <SidebarLayout/>

            <main className="min-w-0 flex-1">
                <HeaderLayout fullName={`${user.firstName} ${user.lastName}`}/>
                <TopbarLayout firstName={user.firstName}/>
                <section className="px-6 mb-24 lg:mt-4">
                    {children}
                </section>
            </main>
        </div>
    );
}

// با cacheComponents خواندن کوکی باید داخل Suspense باشد
export default function PanelLayout({children}: PanelLayoutProps) {
    return (
        <Suspense fallback={<p className="m-auto">در حال بارگذاری...</p>}>
            <Panel>{children}</Panel>
        </Suspense>
    );
}
