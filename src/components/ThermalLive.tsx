import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { PARAMS } from '../data/mock';

export default function ThermalLive() {
  const [temp, setTemp] = useState(36.8);
  const [scan, setScan] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTemp((t) => {
        const next = t + (Math.random() * 0.6 - 0.25);
        return Math.min(39.9, Math.max(34.5, Number(next.toFixed(1))));
      });
      setScan((s) => (s + 1) % 100);
    }, 900);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1320] shadow-[0_0_60px_rgba(0,123,255,0.15)]"
      >
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&q=80"
            alt="Vue industrielle pour inspection thermique"
            className="h-full w-full object-cover opacity-40"
          />
          <div
            className="absolute inset-0 mix-blend-screen opacity-80"
            style={{
              background:
                'radial-gradient(circle at 35% 40%, rgba(255,69,0,0.55), transparent 35%), radial-gradient(circle at 62% 55%, rgba(255,179,0,0.45), transparent 30%), radial-gradient(circle at 78% 28%, rgba(0,123,255,0.35), transparent 25%), linear-gradient(180deg, rgba(10,14,23,0.2), rgba(10,14,23,0.85))',
            }}
          />
          <motion.div
            className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#40E0D0] to-transparent"
            animate={{ top: ['8%', '92%', '8%'] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
          />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(rgba(64,224,208,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(64,224,208,0.15) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
        </div>

        <div className="relative z-10 flex min-h-[280px] flex-col justify-between p-4 sm:min-h-[360px] sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-[Outfit] text-xs uppercase tracking-[0.25em] text-[#40E0D0]">Flux live · Boson+</p>
              <h2 className="mt-1 font-[Chakra_Petch] text-xl font-semibold text-white sm:text-2xl">
                Image thermique radiométrique
              </h2>
            </div>
            <div className="rounded-xl border border-[#FF4500]/40 bg-[#FF4500]/15 px-3 py-2 text-right backdrop-blur">
              <p className="font-[Outfit] text-[10px] uppercase tracking-wider text-[#FFB300]">Temp. mur</p>
              <p className="font-[Chakra_Petch] text-2xl font-bold text-white">{temp.toFixed(1)}°C</p>
            </div>
          </div>

          <div className="mt-auto flex flex-wrap items-end justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#007BFF]/20 px-3 py-1 font-[Outfit] text-xs text-[#4DA3FF]">
                Phase chauffe · {scan}%
              </span>
              <span className="rounded-full bg-[#7B1FA2]/25 px-3 py-1 font-[Outfit] text-xs text-[#CE93D8]">
                FFC OK
              </span>
            </div>
            <div className="flex h-28 w-6 flex-col overflow-hidden rounded-full border border-white/20 sm:h-36">
              <div className="flex-1 bg-gradient-to-b from-[#FF4500] via-[#FFB300] via-40% to-[#007BFF]" />
            </div>
          </div>
        </div>
      </motion.div>

      <div className="flex flex-col gap-4">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl border border-white/10 bg-[#111827]/90 p-5"
        >
          <p className="font-[Outfit] text-xs uppercase tracking-[0.2em] text-white/45">Assistant paramètres</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {PARAMS.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.04 }}
                className="rounded-xl border border-white/5 bg-white/5 px-3 py-2"
              >
                <p className="font-[Outfit] text-[10px] text-white/45">{p.label}</p>
                <p className="font-[Chakra_Petch] text-sm font-semibold text-white">{p.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] p-[1px]"
        >
          <span className="relative flex items-center justify-center gap-3 rounded-2xl bg-[#0a0e17]/40 px-6 py-4 backdrop-blur-sm transition group-hover:bg-transparent">
            <span className="font-[Chakra_Petch] text-lg font-bold tracking-wide text-white sm:text-xl">
              Démarrer l{"'"}inspection
            </span>
            <motion.span
              className="inline-block h-2 w-2 rounded-full bg-white"
              animate={{ scale: [1, 1.6, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
          </span>
        </motion.button>
      </div>
    </div>
  );
}
