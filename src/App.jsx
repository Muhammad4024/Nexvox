import Background from './components/Background';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import ScrollProgress from './components/ScrollProgress';
import SideNav from './components/SideNav';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import SocialProof from './components/SocialProof';
import Features from './components/Features';
import Showcase from './components/Showcase';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import GlobalEffects from './components/GlobalEffects';

const isDesktop = window.innerWidth > 768 && !('ontouchstart' in window);

export default function App() {
  return (
    <>
      <Background />
      {isDesktop && <Loader />}
      {isDesktop && <Cursor />}
      <ScrollProgress />
      <SideNav />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <SocialProof />
        <Features />
        <Showcase />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CtaBanner />
      </main>
      <Footer />
      <Chatbot />
      <GlobalEffects />
    </>
  );
}
