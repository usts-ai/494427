import { motion } from 'framer-motion';
import { DEFECT_ZONES } from '../data/mock';

const SEV: Record<string, string> = {
  critique: 'border-[#FF4500] bg-[#FF4500]/35 shadow-[0_0_20px_rgba(255,69,0,0.45)]',
  modéré: 'border-[#FFB300] bg-[#FFB300]/30 shadow-[0_0_16px_rgba(255,179,0,0.35)]',
  faible: 'border-[#40E0D0] bg-[#40E0D0]/25 shadow-[0_0_12px_rgba(64,224,208,0.3)]',
};

const BADGE: Record<string, string> = {
  critique: 'bg-[#FF4500]/20 text-[#FF6B3D]',
  modéré: 'bg-[#FFB300]/20 text-[#FFB300]',
  faible: 'bg-[#40E0D0]/20 text-[#40E0D0]',
};

export default function DefectMap() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1320]"
      >
        <img
          src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1000&q=80"
          alt="Surface murale inspectée"
          className="h-64 w-full object-cover opacity-50 sm:h-80"
        />
        <div
          className="absolute inset-0 mix-blend-color"
          style={{
            background:
              'linear-gradient(135deg, rgba(0,123,255,0.35), rgba(255,69,0,0.45), rgba(255,179,0,0.3))',
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,69,0,0.4),transparent_40%)]" />

        {DEFECT_ZONES.map((z, i) => (
          <motion.div
            key={z.id}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.1 }}
            whileHover={{ scale: 1.08 }}
            className={`absolute rounded-lg border-2 backdrop-blur-[1px] ${SEV[z.severity]}`}
            style={{
              left: `${z.x}%`,
              top: `${z.y}%`,
              width: `${z.w}%`,
              height: `${z.h}%`,
            }}
          >
            <span className="absolute -top-6 left-0 whitespace-nowrap rounded bg-black/70 px-1.5 py-0.5 font-[Chakra_Petch] text-[10px] text-white">
              {z.id} · {z.delta}
            </span>
          </motion.div>
        ))}

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0a0e17] via-[#0a0e17]/70 to-transparent p-4 pt-12">
          <p className="font-[Outfit] text-xs uppercase tracking-[0.2em] text-[#40E0D0]">Carte des défauts</p>
          <h3 className="font-[Chakra_Petch] text-lg font-semibold text-white sm:text-xl">
            Anomalies de cinétique thermique
          </h3>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/10 bg-[#111827]/90 p-5 sm:p-6"
      >
        <p className="font-[Outfit] text-xs uppercase tracking-[0.2em] text-white/45">Segmentation</p>
        <h3 className="mt-1 font-[Chakra_Petch] text-xl font-semibold text-white">Zones détectées</h3>
        <ul className="mt-5 space-y-3">
          {DEFECT_ZONES.map((z, i) => (
            <motion.li
              key={z.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3"
            >
              <div>
                <p className="font-[Chakra_Petch] font-semibold text-white">{z.id}</p>
                <p className="font-[Outfit] text-xs text-white/45">Écart vs référence</p>
              </div>
              <div className="text-right">
                <p className="font-[Chakra_Petch] text-sm font-bold text-white">{z.delta}</p>
                <span className={`mt-1 inline-block rounded-full px-2 py-0.5 font-[Outfit] text-[10px] capitalize ${BADGE[z.severity]}`}>
                  {z.severity}
                </span>
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-xl bg-gradient-to-r from-[#007BFF] to-[#40E0D0] px-4 py-2.5 font-[Outfit] text-sm font-semibold text-[#0a0e17]"
          >
            Exporter PDF
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 font-[Outfit] text-sm font-medium text-white"
          >
            CSV / JSON
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
