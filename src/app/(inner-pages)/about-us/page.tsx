import { getSeoMetadata } from '@/lib/seo';
import Navbar from '@/components/layout/Navbar';
import InnerPageHero from '@/components/sections/InnerPageHero';
import AboutIntroSection from '@/components/sections/about/AboutIntroSection';
import TimelineSection from '@/components/sections/about/TimelineSection';
import VisionMissionSection from '@/components/sections/about/VisionMissionSection';
import LearnMoreSection from '@/components/sections/about/LearnMoreSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';

export async function generateMetadata() {
  return getSeoMetadata('/about-us', {
    title: 'About Us | KPN Promoters',
    description: 'Learn about KPN Promoters, a trusted real estate developer delivering DTCP & RERA approved residential plots in Chennai.',
    keywords: 'about kpn promoters, real estate developer chennai, plotted development',
  });
}

export default function AboutUsPage() {
  return (
    <div className="w-full">
      <Navbar variant="hero" />

      <InnerPageHero
        bannerMode={true}
        breadcrumbAtTop={true}
        title="About KPN Promoters"
        breadcrumb="Home / About KPN / About Us"
        image="/banner_images/Modern About Us Architectural Banner.png"
      />

      <AboutIntroSection />

      <TimelineSection />

      <VisionMissionSection />

      <LearnMoreSection />

      <TestimonialsSection />
    </div>
  );
}