import Hero from '@/components/Hero';
import ConsultForm from '@/components/ConsultForm';
import ScrollTop from '@/components/ScrollTop';
import MobileBar from '@/components/MobileBar';
import {
  Bundles, Contact, Features, Footer, Gallery, MonthlyPlans, RateCard, Steps, Testimonials,
} from '@/components/Sections';

export default function Home() {
  return (
    <>
      <Hero />
      <main className="container main">
        <ConsultForm />
        <Features />
        <RateCard />
        <MonthlyPlans />
        <Bundles />
        <Gallery />
        <Testimonials />
        <Steps />
        <Contact />
        <Footer />
      </main>
      <ScrollTop />
      <MobileBar />
    </>
  );
}
