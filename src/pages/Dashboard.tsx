import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import CycleTracker from '../components/CycleTracker';
import DefectMap from '../components/DefectMap';
import Footer from '../components/Footer';
import Header from '../components/Header';
import InspectionHistory from '../components/InspectionHistory';
import KpiCards from '../components/KpiCards';
import TempChart from '../components/TempChart';
import ThermalLive from '../components/ThermalLive';

const SECTIONS = ['vue', 'cycle', 'analyse', 'historique'] as const;

export default function Dashboard() {
  const [active, setActive] = useState<string>('vue');
  const [parallax, setParallax] = useState(0);
  const refs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const onScroll = () => setParallax(window.scrollY * 0.25);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { threshold: [0.25, 0.45, 0.6], rootMargin: '-15% 0px -40% 0px' }
    );
    SECTIONS.forEach((id) => {
      const el = refs.current[id];
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const navigate = (id: string) => {
    setActive(id);
    refs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0a0e17] font-[Outfit] text-white">
      <div
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0,123,255,0.35), transparent), radial-gradient(ellipse 60% 40% at 100% 50%, rgba(123,31,162,0.2), transparent), radial-gradient(ellipse 50% 30% at 0% 80%, rgba(64,224,208,0.15), transparent)',
          transform: `translateY(${parallax * 0.15}px)`,
        }}
      />

      <Header active={active} onNavigate={navigate} />

      <main className="relative mx-auto max-w-7xl space-y-10 px-4 py-6 sm:space-y-14 sm:px-6 sm:py-10 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
          style={{ transform: `translateY(${parallax * -0.08}px)` }}
        >
          <div className="mb-6 max-w-3xl sm:mb-8">
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.4em' }}
              animate={{ opacity: 1, letterSpacing: '0.25em' }}
              transition={{ duration: 0.8 }}
              className="font-[Outfit] text-xs uppercase text-[#40E0D0]"
            >
              Logiciel embarqué · Écran tactile
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="mt-3 font-[Chakra_Petch] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Inspection{' '}
              <span className="bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] bg-clip-text text-transparent">
                thermographique
              </span>{' '}
              de bout en bout
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-4 max-w-2xl font-[Outfit] text-sm leading-relaxed text-white/60 sm:text-base"
            >
              Du bouton Démarrer au rapport PDF : configuration Boson+, chauffe ESP32, analyse des écarts
              thermiques et carte des défauts — sans intervention entre les étapes.
            </motion.p>
          </div>
          <KpiCards />
        </motion.section>

        <AnimatePresence mode="wait">
          <section
            id="vue"
            ref={(el) => {
              refs.current.vue = el;
            }}
            className="scroll-mt-24"
          >
            <ThermalLive />
          </section>
        </AnimatePresence>

        <section
          id="cycle"
          ref={(el) => {
            refs.current.cycle = el;
          }}
          className="scroll-mt-24"
        >
          <CycleTracker />
        </section>

        <section
          id="analyse"
          ref={(el) => {
            refs.current.analyse = el;
          }}
          className="scroll-mt-24 space-y-6 sm:space-y-8"
        >
          <TempChart />
          <DefectMap />
        </section>

        <section
          id="historique"
          ref={(el) => {
            refs.current.historique = el;
          }}
          className="scroll-mt-24"
        >
          <InspectionHistory />
        </section>
      </main>

      <Footer />
    </div>
  );
}
