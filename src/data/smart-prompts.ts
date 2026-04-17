import { SmartPrompt } from '../types';

export const SMART_PROMPTS: SmartPrompt[] = [
  { id: 'p0', text: 'How did you sleep?', options: ['Well', 'Okay', 'Badly', "Don't remember"], trigger: "Morning checking routine", color: "#3498db" },
  { id: 'p1', text: 'Caffeine or medication recently?', options: ['Caffeine', 'Meds', 'Both', 'Neither'], trigger: "HR target anomaly", color: "#f39c12" },
  { id: 'p2', text: 'Is the noise bothering you right now?', options: ['Yes', 'A little', 'No', 'Not sure'], trigger: "Ambient noise > 68dB + HRV ↓", color: "#3498db" },
  { id: 'p3', text: 'Is the light affecting you?', options: ['Yes', 'A little', 'No', 'Not sure'], trigger: "Bright environments", color: "#27ae60" },
  { id: 'p4', text: 'Are you masking right now?', options: ['Yes', 'Somewhat', 'No'], trigger: "HR ↑ + Movement ↓ + Calendar event", color: "#8e44ad" },
  { id: 'p5', text: 'Is today different from your usual routine?', options: ['Yes significantly', 'A little', "No it's normal"], trigger: "Out of context activity", color: "#f1c40f" },
  { id: 'p6', text: 'Your system reads Active but you said Regulated. Has something changed?', options: ["Yes I've shifted", 'No I still feel the same', 'Not sure'], trigger: "Self-report mismatch", color: "#e74c3c" },
  { id: 'p7', text: 'Earlier your system was overwhelmed. Any idea what triggered it?', options: ['Sound', 'Light', 'People', 'Routine', 'Body', "Don't know"], trigger: "Post-overwhelm recovery block", color: "#3498db" },
  { id: 'p8', text: "Is something coming up that's on your mind?", options: ['Yes', 'A little', 'No'], trigger: "HR ↑ + EDA spike + no movement", color: "#e67e22" }
];
