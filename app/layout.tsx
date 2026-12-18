import type {Metadata} from "next";
import {Vazirmatn} from "next/font/google";
import "./globals.css";
import Providers from "@/app/providers";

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
        <Providers>
            {children}
        </Providers>
        </body>
        </html>
    );
}
