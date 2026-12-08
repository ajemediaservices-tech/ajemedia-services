import Hero from '@/components/Hero';
import ConsultForm from '@/components/ConsultForm';
import ScrollTop from '@/components/ScrollTop';
import MobileBar from '@/components/MobileBar';
import DomainHosting from '@/components/DomainHosting';
import {
  AppRateCard, Bundles, Contact, Features, Footer, Gallery, MonthlyPlans, RateCard, SiapOnline, Steps, Testimonials,
} from '@/components/Sections';

export default function Home() {
  return (
    <>
      <Hero />
      <main className="container main">
        <ConsultForm />
        <Features />
        <RateCard />
        <DomainHosting />
        <SiapOnline />
        <AppRateCard />
        <MonthlyPlans />
        <Bundles />
        <Gallery />
        <Testimonials />
        <Steps />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
      <MobileBar />
    </>
  );
}
