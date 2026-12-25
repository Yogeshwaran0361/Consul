import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'motion/react';
import { SOLD_BUSES } from './data/buses';
import { LanguageProvider } from './context/LanguageContext';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BusShowroom from './components/BusShowroom';
import AboutSection from './components/AboutSection';
import DestinationBanner from './components/DestinationBanner';
import ServicesSection from './components/ServicesSection';
import HandoverExperience from './components/HandoverExperience';
import SuccessStories from './components/SuccessStories';
import SoldBusGallery from './components/SoldBusGallery';
import JourneyTimeline from './components/JourneyTimeline';
import EnquirySection from './components/EnquirySection';
import FaqSection from './components/FaqSection';
import OwnerSection from './components/OwnerSection';
import OwnerPage from './components/OwnerPage';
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
  const [showOwnerPage, setShowOwnerPage] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.location.pathname === '/owner' ||
      window.location.hash === '#/owner'
    );
  });

  useEffect(() => {
    const onPop = () => {
      setShowOwnerPage(
        window.location.pathname === '/owner' ||
          window.location.hash === '#/owner'
      );
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
    };
  }, []);

  const openOwnerPage = useCallback(() => {
    setShowOwnerPage(true);
    try {
      window.history.pushState({ page: 'owner' }, '', '/owner');
    } catch {
      window.location.hash = '#/owner';
    }
  }, []);

  const closeOwnerPage = useCallback(() => {
    setShowOwnerPage(false);
    try {
      window.history.pushState({ page: 'home' }, '', '/');
    } catch {
      window.location.hash = '';
    }
    window.setTimeout(() => ScrollTrigger.refresh(), 120);
  }, []);

  // Desktop-only Lenis so phones keep native touch scrolling at full speed
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isDesktop = window.matchMedia(
      '(min-width: 1024px) and (pointer: fine)'
    ).matches;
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

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad, { once: true });
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 550);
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
    window.setTimeout(() => ScrollTrigger.refresh(), 160);
  }, []);

  const isLightboxOpen = lightboxState.index !== null;

  if (showOwnerPage) {
    return (
      <LanguageProvider>
        <MotionConfig reducedMotion="user">
          <OwnerPage onBack={closeOwnerPage} />
        </MotionConfig>
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[#07090C] text-[#F5F3EE]">
          <LoadingScreen onDone={handleLoaderDone} />
          <ScrollProgress />
          <CustomCursor />
          <Navbar onNavigate={handleNavigate} onOpenOwner={openOwnerPage} />

          <main>
            <Hero
              onExploreStories={() => handleNavigate('showroom-3d')}
              onOpenBus={(bus) => handleOpenBus(bus, SOLD_BUSES)}
            />
            <BusShowroom />
            <AboutSection onOpenBus={(bus) => handleOpenBus(bus, SOLD_BUSES)} />
            <DestinationBanner
              onOpenBus={(bus) => handleOpenBus(bus, SOLD_BUSES)}
            />
            <ServicesSection />
            <HandoverExperience onOpenBus={handleOpenBus} />
            <SuccessStories onOpenBus={handleOpenBus} />
            <SoldBusGallery onOpenBus={handleOpenBus} />
            <JourneyTimeline />
            <EnquirySection />
            <FaqSection />
            <OwnerSection onOpenOwnerPage={openOwnerPage} />
            <ContactSection />
          </main>

          <Footer onNavigate={handleNavigate} onOpenOwner={openOwnerPage} />
          <FloatingContact hidden={isLightboxOpen} />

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
    </LanguageProvider>
  );
}
