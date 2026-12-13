import { motion } from 'framer-motion';

const SOCIALS = [
  { label: 'LinkedIn', href: '#' },
  { label: 'YouTube', href: '#' },
  { label: 'GitHub', href: '#' },
];

const LEGAL = [
  { label: 'Mentions légales', href: '#' },
  { label: 'Confidentialité', href: '#' },
  { label: 'Conditions', href: '#' },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/10 bg-[#070b12]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(64,224,208,0.12),_transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="mb-3 font-[Chakra_Petch] text-xl font-semibold text-white">ThermoMur</div>
            <p className="max-w-xs font-[Outfit] text-sm leading-relaxed text-white/55">
              Logiciel embarqué d{"'"}inspection thermographique — du démarrage tactile au rapport PDF, sans intervention.
            </p>
          </div>

          <div>
            <div className="mb-3 font-[Outfit] text-xs font-semibold uppercase tracking-[0.2em] text-[#40E0D0]">
              Réseaux
            </div>
            <ul className="space-y-2">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <motion.a
                    href={s.href}
                    className="inline-flex items-center gap-2 font-[Outfit] text-sm text-white/60"
                    whileHover={{ x: 6, color: '#40E0D0' }}
                  >
                    <span className="h-1 w-1 rounded-full bg-[#007BFF]" />
                    {s.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-3 font-[Outfit] text-xs font-semibold uppercase tracking-[0.2em] text-[#40E0D0]">
              Légal
            </div>
            <ul className="space-y-2">
              {LEGAL.map((l) => (
                <li key={l.label}>
                  <motion.a
                    href={l.href}
                    className="inline-flex items-center gap-2 font-[Outfit] text-sm text-white/60"
                    whileHover={{ x: 6, color: '#FFB300' }}
                  >
                    <span className="h-1 w-1 rounded-full bg-[#7B1FA2]" />
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-[Outfit] text-xs text-white/40">
            © 2026 ThermoMur — Démo visuelle · Boson+ · ESP32 · Hors ligne
          </p>
          <motion.div
            className="h-1 w-32 rounded-full bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0]"
            animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            style={{ backgroundSize: '200% 200%' }}
          />
        </div>
      </div>
    </footer>
  );
}
