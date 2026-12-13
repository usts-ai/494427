import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { TEMP_SERIES } from '../data/mock';

export default function TempChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-white/10 bg-[#111827]/90 p-4 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-[Outfit] text-xs uppercase tracking-[0.2em] text-[#FFB300]">Cinétique thermique</p>
          <h3 className="mt-1 font-[Chakra_Petch] text-xl font-semibold text-white sm:text-2xl">
            Température mur / panneaux
          </h3>
        </div>
        <p className="font-[Outfit] text-xs text-white/45">Coupure auto à 40 °C · Watchdog ESP32</p>
      </div>

      <div className="h-56 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={TEMP_SERIES} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="murGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF4500" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#FF4500" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="panGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#007BFF" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#007BFF" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis
              dataKey="t"
              tick={{ fill: 'rgba(255,255,255,0.45)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'rgba(255,255,255,0.45)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              domain={[15, 95]}
            />
            <Tooltip
              contentStyle={{
                background: '#0d1320',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 12,
                fontFamily: 'Outfit, sans-serif',
                fontSize: 12,
              }}
              labelStyle={{ color: '#40E0D0' }}
            />
            <Legend
              wrapperStyle={{ fontFamily: 'Outfit, sans-serif', fontSize: 12, color: '#fff' }}
            />
            <Area
              type="monotone"
              dataKey="mur"
              name="Mur (°C)"
              stroke="#FF6B3D"
              fill="url(#murGrad)"
              strokeWidth={2.5}
            />
            <Area
              type="monotone"
              dataKey="panneau"
              name="Panneaux (°C)"
              stroke="#4DA3FF"
              fill="url(#panGrad)"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="cible"
              name="Seuil 40 °C"
              stroke="#40E0D0"
              strokeDasharray="6 4"
              dot={false}
              strokeWidth={1.5}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
