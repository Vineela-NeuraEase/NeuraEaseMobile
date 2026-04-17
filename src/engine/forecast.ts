import { FragilityHour } from '../types';

export const generateForecast = (load: number, cap: number): FragilityHour[] =>
  Array.from({ length: 6 }).map((_, i) => {
    const pLoad = load * (1 - i * 0.1) + 0.3 * (i * 0.1);
    let pCap = Math.min(Math.max(cap - (pLoad > 0.6 ? 0.05 * i : -0.02 * i), 0), 1);
    let status: FragilityHour['status'] = 'Stable';
    if (pLoad > pCap) status = 'Fragile';
    else if (pLoad > pCap * 0.7) status = 'Caution';
    return { hourLabel: `+${i + 1}h`, status, loadProjected: pLoad, capacityProjected: pCap };
  });
