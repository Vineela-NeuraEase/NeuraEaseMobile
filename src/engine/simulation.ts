import { SensorData, UserContext, NervousSystemProfile } from '../types';

let simulationTime = 0;
let currentLoad = 0.2;
let targetLoad = 0.2;
let capacity = 1.0;
let cumulativeStrain = 0.0;
let currentContext: UserContext = 'home';
let forcedSignalQuality = 1.0;
let currentProfile: NervousSystemProfile =
  (localStorage.getItem('neuraease_profile') as NervousSystemProfile) || 'Balanced';

export const getSimState = () => ({ currentLoad, capacity, cumulativeStrain, currentContext, currentProfile });
export const setContext = (ctx: UserContext) => { currentContext = ctx; targetLoad = ctx === 'work' ? 0.7 : 0.3; };
export const setProfile = (p: NervousSystemProfile) => { currentProfile = p; localStorage.setItem('neuraease_profile', p); if (p === 'Sensory-Sensitive') targetLoad = Math.max(targetLoad, 0.4); };
export const setLoad = (v: number) => { currentLoad = v; };
export const setCap = (v: number) => { capacity = v; };

export const simulate = (): SensorData => {
  simulationTime += 1;
  if (forcedSignalQuality < 0.8) forcedSignalQuality += 0.01;
  if (simulationTime % 50 === 0) {
    const vol = currentContext === 'work' ? 0.3 : 0.1;
    const base = currentContext === 'work' ? 0.5 : 0.3;
    targetLoad = Math.min(Math.max(base + (Math.random() - 0.4) * vol * 2, 0.1), 0.95);
  }
  currentLoad += (targetLoad - currentLoad) * 0.02;
  return { hr: 60 + currentLoad * 40 + Math.random() * 2, hrv: 100 - currentLoad * 80 + Math.random() * 5, activity: currentLoad, dataQuality: forcedSignalQuality };
};

export const computeMetabolism = (sensors: SensorData) => {
  if (currentLoad > 0.6) capacity = Math.max(0.1, capacity - 0.005 * (currentLoad - 0.5));
  else if (currentLoad < 0.4) capacity = Math.min(1.0, capacity + 0.002);
  cumulativeStrain = 1.0 - capacity;
  return { acuteStress: currentLoad, cumulativeStrain, capacity, recoverySignal: (sensors.hrv > 60 && currentLoad < 0.4) ? 0.8 : 0.2 };
};
