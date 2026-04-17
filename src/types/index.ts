export enum SystemState {
  Regulated = 'Regulated',
  Active = 'Active',
  Overwhelmed = 'Overwhelmed',
  Shutdown = 'Shutdown',
  Learning = 'Learning'
}

export type UserContext = 'home' | 'work' | 'public';
export type InterventionCategory = 'sensory' | 'cognitive' | 'movement' | 'environment' | 'hydration';
export type FeedbackType = 'better' | 'same' | 'worse';
export type LogTag = string;
export type NervousSystemProfile = 'Balanced' | 'Sensory-Sensitive' | 'Dopamine-Driven';

export interface Intervention {
  id: string;
  title: string;
  insight: string;
  instruction: string;
  steps: string[];
  durationSec: number;
  category: InterventionCategory;
  intensity: 'low' | 'medium';
  allowedStates: SystemState[];
  context: ('home' | 'work' | 'public' | 'all')[];
  reversibility: 'high';
}

export interface FragilityHour {
  hourLabel: string;
  status: 'Stable' | 'Caution' | 'Fragile' | 'Uncertain';
  loadProjected: number;
  capacityProjected: number;
}

export interface SensorData {
  hr: number;
  hrv: number;
  activity: number;
  dataQuality: number;
}

export interface HistoryPoint {
  timeOffset: number;
  load: number;
  recovery: number;
  capacity: number;
}

export interface EngineOutput {
  state: SystemState;
  trend: 'Rising' | 'Stable' | 'Resolving';
  confidence: number;
  explanation: string;
  topFactors: string[];
  suggestedAction: Intervention | null;
  fragilityForecast: FragilityHour[];
  recoveryHistory: HistoryPoint[];
  loadScore: number;
  currentContext: UserContext;
  profile: NervousSystemProfile;
}

export interface SmartPrompt {
  id: string;
  text: string;
  options: string[];
  trigger: string;
  color: string;
}
