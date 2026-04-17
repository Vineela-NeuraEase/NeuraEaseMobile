import { Intervention, SystemState, UserContext } from '../types';
import { INTERVENTIONS } from '../data';

export const selectIntervention = (state: SystemState, _factors: string[], context: UserContext): Intervention | null => {
  const c = INTERVENTIONS.filter(i => i.allowedStates.includes(state));
  if (!c.length) return null;
  return c.sort((a, b) => {
    const ac = a.context.includes(context) || a.context.includes('all');
    const bc = b.context.includes(context) || b.context.includes('all');
    if (ac && !bc) return -1;
    if (!ac && bc) return 1;
    if (state === SystemState.Overwhelmed) {
      if (a.intensity === 'low' && b.intensity !== 'low') return -1;
      if (b.intensity === 'low' && a.intensity !== 'low') return 1;
    }
    return a.durationSec - b.durationSec;
  })[0];
};
