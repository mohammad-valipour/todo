import HeaderLayout from "@/features/website/home/components/header_layout";
import HeroSection from "@/features/website/home/components/hero_section";
import FeaturesSection from "@/features/website/home/components/features_section";
import StepsSection from "@/features/website/home/components/steps_section";
import CtaSection from "@/features/website/home/components/cta_section";
import LandingFooter from "@/features/website/home/components/footer_layout";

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