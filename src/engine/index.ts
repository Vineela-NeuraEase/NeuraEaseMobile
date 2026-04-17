import { EngineOutput, SystemState, HistoryPoint, UserContext, NervousSystemProfile, FeedbackType, LogTag } from '../types';
import { simulate, computeMetabolism, setContext, setProfile, getSimState, setLoad, setCap } from './simulation';
import { determineState, applyHysteresis, getStateColor } from './state-machine';
import { generateForecast } from './forecast';
import { selectIntervention } from './intervention-selector';

export { getStateColor };

let tick = 0;
let history: HistoryPoint[] = [];

export const setEngineContext = (ctx: UserContext) => setContext(ctx);
export const setEngineProfile = (p: NervousSystemProfile) => setProfile(p);

export const submitUserLog = (logType: SystemState, tags: LogTag[] = [], _isFull = false, _fullData: any = null) => {
  const { currentProfile } = getSimState();
  let sMul = 1, dMul = 1, rMul = 1;
  if (currentProfile === 'Sensory-Sensitive') { sMul = 2; dMul = 1.2; }
  else if (currentProfile === 'Dopamine-Driven') { dMul = 1.5; rMul = 2; }

  if (logType === SystemState.Overwhelmed || logType === SystemState.Shutdown) { setLoad(0.85); setCap(Math.max(getSimState().capacity - 0.1 * dMul, 0.1)); }
  else if (logType === SystemState.Active) { setLoad(0.65); }
  else { setLoad(0.25); setCap(Math.min(getSimState().capacity + 0.05 * rMul, 1)); }

  for (const tag of tags) {
    const s = getSimState();
    if (['Too Hot', 'Pain/Migraine', 'POTS/Dizzy'].includes(tag)) { setCap(Math.max(0.05, s.capacity - 0.25 * dMul)); setLoad(Math.max(s.currentLoad, 0.5)); }
    if (['Switching/Trans', 'Waiting Mode', 'Masking'].includes(tag)) { const m = tag === 'Waiting Mode' && currentProfile === 'Dopamine-Driven' ? 2.5 : 1; setLoad(Math.min(0.98, s.currentLoad + 0.15)); setCap(s.capacity - 0.08 * m * dMul); }
    if (['Too Bright', 'Loud/Chaotic', 'Visual Shear', 'Stuffy/Air'].includes(tag)) setLoad(Math.min(0.95, s.currentLoad + 0.1 * sMul));
    if (['Empty/Crash', 'Hunger/Thirst', 'Poor Sleep'].includes(tag)) { setCap(Math.max(0.1, s.capacity - 0.15 * dMul)); if (tag === 'Empty/Crash') setLoad(Math.max(s.currentLoad - 0.2, 0.1)); }
    if (['Stuck/Paralysis', 'Spinning/Racing'].includes(tag)) setLoad(Math.max(s.currentLoad, 0.6));
    if (tag === 'Spinning/Racing') setLoad(Math.max(getSimState().currentLoad, 0.75));
    if (['Deep Sleep', 'Co-regulation', 'Nature/Sun'].includes(tag)) { const s2 = getSimState(); setCap(Math.min(1, s2.capacity + 0.15 * rMul)); setLoad(Math.max(0.1, s2.currentLoad - 0.15)); }
    if (['Flow State', 'Special Interest'].includes(tag)) { const m = currentProfile === 'Dopamine-Driven' ? 2 : 1; setCap(Math.min(1, getSimState().capacity + 0.1 * m * rMul)); }
    if (tag === 'Stimming (Joy)') { const s2 = getSimState(); setLoad(Math.max(0.1, s2.currentLoad - 0.2)); setCap(Math.min(1, s2.capacity + 0.05 * rMul)); }
  }
  getEngineState();
};

export const submitFeedback = (_id: string, fb: FeedbackType) => {
  if (fb === 'better') { const s = getSimState(); setCap(Math.min(s.capacity + 0.1, 1)); setLoad(Math.max(s.currentLoad - 0.2, 0.1)); }
};

export const confirmIntervention = (_id: string) => { setLoad(Math.max(getSimState().currentLoad - 0.15, 0.1)); };

export const getEngineState = (): EngineOutput => {
  const sensors = simulate();
  const metrics = computeMetabolism(sensors);
  tick++;
  if (tick % 5 === 0) { history.push({ timeOffset: 0, load: metrics.acuteStress, recovery: metrics.recoverySignal, capacity: metrics.capacity }); history.forEach(h => h.timeOffset -= 1); if (history.length > 50) history.shift(); }

  const det = determineState(metrics, sensors.dataQuality);
  const state = applyHysteresis(det);
  const { currentContext, currentProfile } = getSimState();

  const factors: string[] = [];
  if (metrics.acuteStress > 0.6) factors.push('Sympathetic Drive');
  if (metrics.capacity < 0.4) factors.push('Allostatic Load');
  if (metrics.recoverySignal > 0.6) factors.push('Vagal Tone');
  if (sensors.hrv < 40) factors.push('Cardiac Coherence');
  if (!factors.length) factors.push('Basal Tone');

  return {
    state, trend: metrics.acuteStress > getSimState().currentLoad ? 'Rising' : 'Resolving',
    confidence: sensors.dataQuality, explanation: det.reason, topFactors: factors.slice(0, 3),
    suggestedAction: selectIntervention(state, factors, currentContext),
    fragilityForecast: generateForecast(metrics.acuteStress, metrics.capacity),
    recoveryHistory: [...history], loadScore: Math.round(metrics.acuteStress * 100),
    currentContext, profile: currentProfile,
  };
};

export const triggerManualSave = (): EngineOutput => {
  const s = getEngineState();
  try { localStorage.setItem('neuraease_v1_snapshot', JSON.stringify({ timestamp: new Date().toISOString(), engineData: s })); } catch {}
  return s;
};
