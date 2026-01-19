import Hero from '@/components/Hero';
import Services from '@/components/Services';
import WhyChooseUs from '@/components/WhyChooseUs';
import History from '@/components/History';
import Gallery from '@/components/Gallery';
import Blog from '@/components/Blog';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Services />
      <WhyChooseUs />
      <History />
      <Gallery />
      <Blog />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}


