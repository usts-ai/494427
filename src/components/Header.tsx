import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { NAV_LINKS } from '../data/mock';

type HeaderProps = {
  active: string;
  onNavigate: (id: string) => void;
};

export default function Header({ active, onNavigate }: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0e17]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <motion.button
          type="button"
          className="group flex items-center gap-3"
          onClick={() => onNavigate('vue')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#007BFF] via-[#7B1FA2] to-[#40E0D0]">
            <span className="absolute inset-0 animate-pulse bg-white/10" />
            <span className="font-[Chakra_Petch] text-sm font-bold text-white">TM</span>
          </span>
          <span className="text-left">
            <span className="block font-[Chakra_Petch] text-lg font-semibold tracking-wide text-white sm:text-xl">
              ThermoMur
            </span>
            <span className="hidden text-xs text-[#40E0D0]/80 sm:block">Inspection thermographique</span>
          </span>
        </motion.button>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <motion.button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className={`relative rounded-lg px-4 py-2 font-[Outfit] text-sm font-medium transition-colors ${
                active === link.id ? 'text-white' : 'text-white/60 hover:text-white'
              }`}
              whileHover={{ y: -1 }}
            >
              {active === link.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#007BFF]/30 to-[#40E0D0]/20"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </motion.button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-[#40E0D0]/30 bg-[#40E0D0]/10 px-3 py-1.5 sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#40E0D0] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#40E0D0]" />
            </span>
            <span className="font-[Outfit] text-xs font-medium text-[#40E0D0]">Cycle en cours</span>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <span className="flex flex-col gap-1.5">
              <span className={`h-0.5 w-5 bg-white transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`h-0.5 w-5 bg-white transition ${open ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-5 bg-white transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    onNavigate(link.id);
                    setOpen(false);
                  }}
                  className={`rounded-lg px-4 py-3 text-left font-[Outfit] text-sm ${
                    active === link.id
                      ? 'bg-[#007BFF]/20 text-[#40E0D0]'
                      : 'text-white/70'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
