import HeaderLayout from "@/features/wesite/home/components/header_layout";
import HeroSection from "@/features/wesite/home/components/hero_section";
import FeaturesSection from "@/features/wesite/home/components/features_section";
import StepsSection from "@/features/wesite/home/components/steps_section";
import CtaSection from "@/features/wesite/home/components/cta_section";
import LandingFooter from "@/features/wesite/home/components/footer_layout";

export default function HomeTemplate() {
    return (
        <main className="w-full min-h-screen">
            <HeaderLayout/>
            <HeroSection/>
            <FeaturesSection/>
            <StepsSection/>
            <CtaSection/>
            <LandingFooter/>
        </main>
    );
}