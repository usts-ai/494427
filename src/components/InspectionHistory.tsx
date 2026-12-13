import { motion } from 'framer-motion';
import { INSPECTIONS } from '../data/mock';

export default function InspectionHistory() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-white/10 bg-[#111827]/90 p-4 sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-[Outfit] text-xs uppercase tracking-[0.2em] text-[#CE93D8]">Historique</p>
          <h3 className="mt-1 font-[Chakra_Petch] text-xl font-semibold text-white sm:text-2xl">
            Inspections récentes
          </h3>
        </div>
        <span className="font-[Outfit] text-xs text-white/40">SQLite local · hors ligne</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {INSPECTIONS.map((ins, i) => (
          <motion.article
            key={ins.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -4 }}
            className="group overflow-hidden rounded-xl border border-white/10 bg-[#0d1320]"
          >
            <div className="relative h-28 overflow-hidden sm:h-32">
              <img
                src={ins.image}
                alt={ins.site}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1320] to-transparent" />
              <span className="absolute left-3 top-3 rounded-full bg-[#007BFF]/80 px-2 py-0.5 font-[Outfit] text-[10px] text-white backdrop-blur">
                {ins.id}
              </span>
            </div>
            <div className="p-4">
              <h4 className="font-[Outfit] text-sm font-semibold text-white sm:text-base">{ins.site}</h4>
              <p className="mt-1 font-[Outfit] text-xs text-white/45">{ins.date}</p>
              <div className="mt-3 flex items-center justify-between">
                <span
                  className={`rounded-full px-2.5 py-1 font-[Outfit] text-xs ${
                    ins.result === 'Conforme'
                      ? 'bg-[#40E0D0]/15 text-[#40E0D0]'
                      : 'bg-[#FF4500]/15 text-[#FF6B3D]'
                  }`}
                >
                  {ins.result}
                </span>
                <span className="font-[Outfit] text-xs capitalize text-white/40">{ins.status}</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
