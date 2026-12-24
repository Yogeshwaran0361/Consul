import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'motion/react';
import { SOLD_BUSES } from './data/buses';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import InteractiveShowroom from './components/InteractiveShowroom';
import ServicesSection from './components/ServicesSection';
import SuccessStories from './components/SuccessStories';
import SoldBusGallery from './components/SoldBusGallery';
import HowItWorks from './components/HowItWorks';
import EnquirySection from './components/EnquirySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';
import ImageLightbox from './components/ImageLightbox';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const [lightboxState, setLightboxState] = useState({
    items: SOLD_BUSES,
    index: null,
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleOpenBus = useCallback((bus, list = SOLD_BUSES) => {
    const activeList = list && list.length > 0 ? list : SOLD_BUSES;
    const idx = Math.max(
      0,
      activeList.findIndex((item) => item.id === bus.id)
    );
    setLightboxState({ items: activeList, index: idx });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, index: null }));
  }, []);

  const handleLoaderDone = useCallback(() => {
    window.setTimeout(() => ScrollTrigger.refresh(), 120);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080A0D] text-[#F5F3EE]">
        <LoadingScreen onDone={handleLoaderDone} />
        <ScrollProgress />
        <CustomCursor />
        <Navbar onNavigate={handleNavigate} />

        <main>
          <Hero
            onExploreStories={() => handleNavigate('success-stories')}
            onOpenBus={(bus) => handleOpenBus(bus, SOLD_BUSES)}
          />
          <AboutSection onOpenBus={(bus) => handleOpenBus(bus, SOLD_BUSES)} />
          <InteractiveShowroom
            onOpenBus={(bus) => handleOpenBus(bus, SOLD_BUSES)}
          />
          <ServicesSection />
          <SuccessStories onOpenBus={(bus) => handleOpenBus(bus, SOLD_BUSES)} />
          <SoldBusGallery onOpenBus={handleOpenBus} />
          <HowItWorks />
          <EnquirySection />
          <ContactSection />
        </main>

        <Footer onNavigate={handleNavigate} />
        <FloatingContact />

        <ImageLightbox
          items={lightboxState.items}
          currentIndex={lightboxState.index}
          onClose={handleCloseLightbox}
          onSelectIndex={(idx) =>
            setLightboxState((prev) => ({ ...prev, index: idx }))
          }
        />
      </div>
    </MotionConfig>
  );
}
