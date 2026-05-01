import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import StatsBar from '@/components/StatsBar';
import About from '@/components/About';
import Services from '@/components/Services';
import WhyChooseUs from '@/components/WhyChooseUs';
import Testimonials from '@/components/Testimonials';
import History from '@/components/History';
import Gallery from '@/components/Gallery';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <StatsBar />
      <About />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <History />
      <Gallery />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
