import type {Metadata} from "next";
import {Vazirmatn} from "next/font/google";
import "./globals.css";
import SidebarLayout from "@/components/layout/sidebar_layout";
import HeaderLayout from "@/components/layout/header_layout";
import TopbarLayout from "@/components/layout/topbar_layout";

const vazirmtn = Vazirmatn({
    variable: "--vazirmtn",
    subsets: ["arabic"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
    title: "کارا | مدیریت ساده کارها",
    description: "یک ابزار ساده و مینیمال برای مدیریت کارهای روزانه",
};

export default function RootLayout({children}: LayoutProps<"/">) {
    return (
        <html lang="fa" dir="rtl" className={`${vazirmtn.variable} h-full antialiased`}>
        <body className="flex min-h-screen bg-background">

        <SidebarLayout/>

        <main className="min-w-0 flex-1">
            <HeaderLayout/>
            <TopbarLayout/>
            <section className="px-6 mb-24 lg:mt-4">
                {children}
            </section>
        </main>
        </body>
        </html>
    );
}
