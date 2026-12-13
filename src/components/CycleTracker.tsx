import { motion } from 'framer-motion';
import { EQUIPMENT, PHASES } from '../data/mock';

export default function CycleTracker() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/10 bg-[#111827]/90 p-5 sm:p-6"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-[Outfit] text-xs uppercase tracking-[0.2em] text-[#40E0D0]">Séquencement</p>
            <h3 className="mt-1 font-[Chakra_Petch] text-xl font-semibold text-white sm:text-2xl">
              Cycle d{"'"}inspection automatique
            </h3>
          </div>
          <span className="rounded-full border border-[#FFB300]/40 bg-[#FFB300]/10 px-3 py-1 font-[Outfit] text-xs text-[#FFB300]">
            Sécurité 40 °C active
          </span>
        </div>

        <div className="relative space-y-0">
          <div className="absolute bottom-3 left-[15px] top-3 w-px bg-gradient-to-b from-[#40E0D0] via-[#007BFF] to-white/10 sm:left-[19px]" />
          {PHASES.map((phase, i) => {
            const done = phase.status === 'done';
            const active = phase.status === 'active';
            return (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="relative flex items-center gap-4 py-3"
              >
                <span
                  className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border sm:h-10 sm:w-10 ${
                    done
                      ? 'border-[#40E0D0] bg-[#40E0D0]/20 text-[#40E0D0]'
                      : active
                        ? 'border-[#007BFF] bg-[#007BFF]/30 text-white'
                        : 'border-white/20 bg-white/5 text-white/40'
                  }`}
                >
                  {active ? (
                    <motion.span
                      className="h-2.5 w-2.5 rounded-full bg-[#40E0D0]"
                      animate={{ scale: [1, 1.4, 1] }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                    />
                  ) : (
                    <span className="font-[Chakra_Petch] text-xs font-bold sm:text-sm">{phase.id}</span>
                  )}
                </span>
                <div
                  className={`flex-1 rounded-xl border px-4 py-3 ${
                    active
                      ? 'border-[#007BFF]/40 bg-[#007BFF]/10'
                      : done
                        ? 'border-white/5 bg-white/[0.03]'
                        : 'border-white/5 bg-transparent opacity-50'
                  }`}
                >
                  <p className="font-[Outfit] text-sm font-medium text-white sm:text-base">{phase.name}</p>
                  <p className="font-[Outfit] text-xs text-white/45">
                    {done ? 'Terminé' : active ? 'En cours — panneaux ESP32' : 'En attente'}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl border border-white/10 bg-[#111827]/90 p-5 sm:p-6"
      >
        <p className="font-[Outfit] text-xs uppercase tracking-[0.2em] text-[#CE93D8]">Équipements</p>
        <h3 className="mt-1 font-[Chakra_Petch] text-xl font-semibold text-white">État du kit</h3>
        <ul className="mt-5 space-y-3">
          {EQUIPMENT.map((eq, i) => (
            <motion.li
              key={eq.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.06 }}
              whileHover={{ x: 4 }}
              className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3"
            >
              <span className="mt-1 flex h-2.5 w-2.5 shrink-0 rounded-full bg-[#40E0D0] shadow-[0_0_12px_#40E0D0]" />
              <div>
                <p className="font-[Outfit] text-sm font-medium text-white">{eq.name}</p>
                <p className="font-[Outfit] text-xs text-white/45">{eq.detail}</p>
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="mt-6 overflow-hidden rounded-xl">
          <img
            src="https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt="Équipement industriel d inspection"
            className="h-28 w-full object-cover opacity-70 sm:h-32"
          />
        </div>
      </motion.div>
    </div>
  );
}
