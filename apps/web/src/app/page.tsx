import { HeroSection } from '@/components/landing/HeroSection';
import { FeaturedServices } from '@/components/landing/FeaturedServices';
import { CategoryBrowser } from '@/components/landing/CategoryBrowser';
import { StatsSection } from '@/components/landing/StatsSection';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <CategoryBrowser />
        <FeaturedServices />
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
