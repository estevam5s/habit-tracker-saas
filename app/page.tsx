import { Navbar } from '@/components/landing/navbar';
import { Hero } from '@/components/landing/hero';
import { Logos } from '@/components/landing/logos';
import { Stats } from '@/components/landing/stats';
import { Benefits } from '@/components/landing/benefits';
import { Features } from '@/components/landing/features';
import { DashboardPreview } from '@/components/landing/dashboard-preview';
import { HowItWorks } from '@/components/landing/how-it-works';
import { AIFeatures } from '@/components/landing/ai-features';
import { Evolution } from '@/components/landing/evolution';
import { Testimonials } from '@/components/landing/testimonials';
import { FAQ } from '@/components/landing/faq';
import { CTA } from '@/components/landing/cta';
import { Footer } from '@/components/landing/footer';
import { ScrollEffects } from '@/components/landing/scroll-effects';
import { PricingComparison } from '@/components/landing/pricing-comparison';

export default function Home() {
  return (
    <>
      <Navbar />
      <ScrollEffects />
      <main>
        <Hero />
        <Logos />
        <Stats />
        <Benefits />
        <Features />
        <DashboardPreview />
        <HowItWorks />
        <AIFeatures />
        <Evolution />
        <Testimonials />
        <PricingComparison />
      <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
