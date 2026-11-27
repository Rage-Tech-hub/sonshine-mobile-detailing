import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import PainPoints from "./components/PainPoints";
import Services from "./components/Services";
import OurWork from "./components/OurWork";
import WhyUs from "./components/WhyUs";
import Process from "./components/Process";
import Reviews from "./components/Reviews";
import Faq from "./components/Faq";
import QuoteSection from "./components/QuoteSection";
import Footer from "./components/Footer";
import StickyBar from "./components/StickyBar";

export default function App() {
  return (
    <div className="min-h-screen bg-ink font-body text-cream antialiased">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <PainPoints />
        <Services />
        <OurWork />
        <WhyUs />
        <Process />
        <Reviews />
        <Faq />
        <QuoteSection />
      </main>
      <Footer />
      {/* spacer so the sticky mobile bar never covers the footer */}
      <div className="h-24 sm:hidden" aria-hidden />
      <StickyBar />
    </div>
  );
}
