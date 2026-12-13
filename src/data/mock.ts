export const KPIS = [
  { id: 'sessions', label: 'Inspections', value: 148, unit: '', delta: '+12%', tone: 'cyan' },
  { id: 'defauts', label: 'Défauts détectés', value: 37, unit: '', delta: '+4', tone: 'heat' },
  { id: 'temp', label: 'Temp. max mur', value: 39.8, unit: '°C', delta: 'sécurisé', tone: 'warm' },
  { id: 'duree', label: 'Durée moyenne', value: 8.4, unit: 'min', delta: '-18%', tone: 'blue' },
];

export const PHASES = [
  { id: 1, name: 'Paramètres', status: 'done' as const },
  { id: 2, name: 'Config Boson+', status: 'done' as const },
  { id: 3, name: 'Référence à froid', status: 'done' as const },
  { id: 4, name: 'Chauffe ESP32', status: 'active' as const },
  { id: 5, name: 'Refroidissement', status: 'pending' as const },
  { id: 6, name: 'Analyse & rapport', status: 'pending' as const },
];

export const TEMP_SERIES = [
  { t: '0:00', mur: 18.2, cible: 40, panneau: 22 },
  { t: '0:30', mur: 21.4, cible: 40, panneau: 48 },
  { t: '1:00', mur: 24.8, cible: 40, panneau: 62 },
  { t: '1:30', mur: 28.1, cible: 40, panneau: 71 },
  { t: '2:00', mur: 31.6, cible: 40, panneau: 78 },
  { t: '2:30', mur: 34.2, cible: 40, panneau: 82 },
  { t: '3:00', mur: 36.5, cible: 40, panneau: 85 },
  { t: '3:30', mur: 38.1, cible: 40, panneau: 88 },
  { t: '4:00', mur: 39.4, cible: 40, panneau: 90 },
  { t: '4:20', mur: 39.9, cible: 40, panneau: 42 },
  { t: '5:00', mur: 37.2, cible: 40, panneau: 28 },
  { t: '6:00', mur: 33.8, cible: 40, panneau: 24 },
  { t: '7:00', mur: 30.1, cible: 40, panneau: 22 },
  { t: '8:00', mur: 26.4, cible: 40, panneau: 21 },
];

export const DEFECT_ZONES = [
  { id: 'Z1', x: 18, y: 22, w: 16, h: 14, severity: 'critique', delta: '+4.8°C' },
  { id: 'Z2', x: 52, y: 38, w: 22, h: 18, severity: 'modéré', delta: '+2.1°C' },
  { id: 'Z3', x: 70, y: 12, w: 14, h: 12, severity: 'faible', delta: '+0.9°C' },
  { id: 'Z4', x: 34, y: 62, w: 20, h: 16, severity: 'modéré', delta: '+2.6°C' },
];

export const INSPECTIONS = [
  {
    id: 'INS-2026-148',
    site: 'Mur nord — Entrepôt A',
    date: '13 déc. 2026 · 14:22',
    result: '3 anomalies',
    status: 'terminé',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80',
  },
  {
    id: 'INS-2026-147',
    site: 'Façade ouest — Atelier B',
    date: '13 déc. 2026 · 11:05',
    result: 'Conforme',
    status: 'terminé',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80',
  },
  {
    id: 'INS-2026-146',
    site: 'Cloison technique — Labo',
    date: '12 déc. 2026 · 16:48',
    result: '1 anomalie',
    status: 'terminé',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80',
  },
  {
    id: 'INS-2026-145',
    site: 'Mur porteur — Hall C',
    date: '12 déc. 2026 · 09:30',
    result: '2 anomalies',
    status: 'exporté',
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&q=80',
  },
];

export const EQUIPMENT = [
  { name: 'FLIR Boson+', detail: 'Mode radiométrique · 60 Hz', ok: true },
  { name: 'ESP32 panneaux', detail: '2/2 actifs · Watchdog OK', ok: true },
  { name: 'Sécurité 40 °C', detail: 'Coupure automatique armée', ok: true },
  { name: 'Stockage local', detail: 'TIFF 16 bits · SQLite', ok: true },
];

export const PARAMS = [
  { label: 'Émissivité', value: '0.95' },
  { label: 'Distance', value: '1.20 m' },
  { label: 'T° ambiante', value: '18.4 °C' },
  { label: 'Humidité', value: '42 %' },
  { label: 'Durée chauffe', value: '4 min' },
  { label: 'Cible', value: '40 °C' },
  { label: 'Refroidissement', value: '4 min' },
  { label: 'Cadence', value: '2 img/s' },
];

export const NAV_LINKS = [
  { id: 'vue', label: 'Vue live' },
  { id: 'cycle', label: 'Cycle' },
  { id: 'analyse', label: 'Analyse' },
  { id: 'historique', label: 'Historique' },
];
