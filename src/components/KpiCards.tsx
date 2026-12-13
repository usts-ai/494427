import { motion } from 'framer-motion';
import { KPIS } from '../data/mock';

const TONES: Record<string, string> = {
  cyan: 'from-[#40E0D0]/25 to-transparent border-[#40E0D0]/35',
  heat: 'from-[#FF4500]/25 to-transparent border-[#FF4500]/35',
  warm: 'from-[#FFB300]/25 to-transparent border-[#FFB300]/35',
  blue: 'from-[#007BFF]/25 to-transparent border-[#007BFF]/35',
};

const ACCENT: Record<string, string> = {
  cyan: 'text-[#40E0D0]',
  heat: 'text-[#FF6B3D]',
  warm: 'text-[#FFB300]',
  blue: 'text-[#4DA3FF]',
};

export default function KpiCards() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {KPIS.map((kpi, i) => (
        <motion.div
          key={kpi.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.45 }}
          whileHover={{ y: -4, scale: 1.02 }}
          className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br p-4 sm:p-5 ${TONES[kpi.tone]}`}
        >
          <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/5 blur-2xl" />
          <p className="font-[Outfit] text-xs text-white/55 sm:text-sm">{kpi.label}</p>
          <p className="mt-2 font-[Chakra_Petch] text-2xl font-bold text-white sm:text-3xl">
            {kpi.value}
            {kpi.unit && <span className="ml-1 text-base font-medium text-white/50">{kpi.unit}</span>}
          </p>
          <p className={`mt-2 font-[Outfit] text-xs font-medium ${ACCENT[kpi.tone]}`}>{kpi.delta}</p>
        </motion.div>
      ))}
    </div>
  );
}
