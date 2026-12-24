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
import ServicesSection from './components/ServicesSection';
import HandoverExperience from './components/HandoverExperience';
import SuccessStories from './components/SuccessStories';
import SoldBusGallery from './components/SoldBusGallery';
import JourneyTimeline from './components/JourneyTimeline';
import EnquirySection from './components/EnquirySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';
import MobileContactBar from './components/MobileContactBar';
import ImageLightbox from './components/ImageLightbox';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const [lightboxState, setLightboxState] = useState({
    items: SOLD_BUSES,
    index: null,
  });

  // Use Lenis ONLY on fine-pointer desktop screens so mobile keeps silky native touch scrolling
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isDesktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;
    if (prefersReduced || !isDesktop) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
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

  // Refresh ScrollTrigger once window resources/images settle
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad, { once: true });
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => {
      window.removeEventListener('load', onLoad);
      window.clearTimeout(t);
    };
  }, []);

  const handleNavigate = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20, duration: 0.95 });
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
    window.setTimeout(() => ScrollTrigger.refresh(), 140);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07090C] text-[#F5F3EE]">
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
          <ServicesSection />
          <HandoverExperience onOpenBus={handleOpenBus} />
          <SuccessStories onOpenBus={handleOpenBus} />
          <SoldBusGallery onOpenBus={handleOpenBus} />
          <JourneyTimeline />
          <EnquirySection />
          <ContactSection />
        </main>

        <Footer onNavigate={handleNavigate} />
        <FloatingContact />
        <MobileContactBar />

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
