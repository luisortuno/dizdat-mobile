/** Sample data for milestone 1. Replaced by Amplify in milestone 2. */
export type CategoryKey = 'fashion' | 'food' | 'shopping' | 'travel' | 'design' | 'life';
export const CATEGORY_KEYS: CategoryKey[] = ['fashion', 'food', 'shopping', 'travel', 'design', 'life'];

export type Poll = {
  id: string;
  author: { alias: string; initials: string; color: string } | null; // null = posted without alias
  category: CategoryKey;
  question: string;
  hoursLeft: number;
  yes: number;
  no: number;
};

export const POLLS: Poll[] = [
  { id: 'p1', author: { alias: 'Lime Fox 42', initials: 'LF', color: '#B8F04A' }, category: 'fashion', question: '¿Me pongo las zapatillas blancas esta noche?', hoursLeft: 4, yes: 24, no: 13 },
  { id: 'p2', author: { alias: 'Coral Heron 17', initials: 'CH', color: '#FF7A6B' }, category: 'food', question: '¿Pedirías esto para el brunch?', hoursLeft: 9, yes: 11, no: 6 },
  { id: 'p3', author: null, category: 'life', question: '¿Debería aceptar el trabajo aunque esté más lejos?', hoursLeft: 20, yes: 7, no: 7 },
  { id: 'p4', author: { alias: 'Mint Otter 63', initials: 'MO', color: '#8FE3D1' }, category: 'shopping', question: '¿Me compro esta lámpara para el salón?', hoursLeft: 2, yes: 5, no: 12 },
];

export type ActivityItem = {
  id: string;
  kind: 'point' | 'comeback' | 'alert' | 'no_result' | 'own';
  title: string;
  detail: string;
};

export const ACTIVITY: ActivityItem[] = [
  { id: 'a1', kind: 'point', title: '¿Pedirías esto para el brunch?', detail: 'Final 71 % YES · Coincidiste · Racha 6' },
  { id: 'a2', kind: 'comeback', title: '3 aciertos seguidos', detail: 'Se quitó una alerta: 2/3 → 1/3' },
  { id: 'a3', kind: 'alert', title: '¿Vale la pena el viaje de fin de semana?', detail: 'La tendencia cambió: terminó 58 % NO. Independent Pick.' },
  { id: 'a4', kind: 'no_result', title: '¿Me corto el pelo así?', detail: '8 votos, faltaron 2. No cuenta para tu juego.' },
  { id: 'a5', kind: 'own', title: '¿Me pongo las zapatillas blancas?', detail: 'Cerró: 64 % YES · 42 votos · 6 comentarios' },
];

export const PROFILE_STATS = {
  trendScore: 128,
  accuracy: 72,
  streak: 6,
  bestStreak: 14,
  alerts: 1,
  total: 178,
  majority: 128,
  independent: 50,
  bestCategory: 'food' as CategoryKey,
  bestCategoryPct: 78,
  blocked: 2,
  dailyHits: 4,
};
