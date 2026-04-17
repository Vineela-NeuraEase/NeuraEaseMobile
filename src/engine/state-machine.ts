import { SystemState } from '../types';

let lastState = SystemState.Regulated;

export const getStateColor = (state: SystemState): string => {
  const map: Record<SystemState, string> = {
    [SystemState.Regulated]: '#00B5AD',
    [SystemState.Active]: '#F5A623',
    [SystemState.Overwhelmed]: '#E67E22',
    [SystemState.Shutdown]: '#6C5CE7',
    [SystemState.Learning]: '#A0C4FF',
  };
  return map[state] ?? '#A0C4FF';
};

export const determineState = (
  m: { acuteStress: number; cumulativeStrain: number; capacity: number },
  dq: number
): { state: SystemState; reason: string } => {
  if (dq < 0.8) return { state: SystemState.Learning, reason: 'Collecting baseline data. Your system is calibrating.' };
  if (m.capacity < 0.25) return { state: SystemState.Overwhelmed, reason: 'Capacity depleted.' };
  if (m.capacity < 0.4 && m.acuteStress < 0.3) return { state: SystemState.Shutdown, reason: 'System offline. Recovery mode.' };
  if (m.acuteStress > 0.5) return { state: SystemState.Active, reason: 'System running hot. Activation rising.' };
  return { state: SystemState.Regulated, reason: 'Energy flow is balanced.' };
};

export const applyHysteresis = (d: { state: SystemState }) => {
  if (d.state !== lastState) {
    if (d.state === SystemState.Learning || d.state === SystemState.Overwhelmed) lastState = d.state;
    else if (lastState === SystemState.Learning) lastState = d.state;
    else if (Math.random() > 0.8) lastState = d.state;
  }
  return lastState;
};
