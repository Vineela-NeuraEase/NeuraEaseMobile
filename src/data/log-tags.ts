export const LOG_TAGS_CATEGORIES = {
  Environment: ['Too Bright', 'Too Hot', 'Stuffy/Air', 'Loud/Chaotic', 'Visual Shear'],
  Brain: ['Stuck/Paralysis', 'Switching/Trans', 'Spinning/Racing', 'Waiting Mode', 'Empty/Crash'],
  Body: ['Pain/Migraine', 'POTS/Dizzy', 'Hunger/Thirst', 'Masking', 'Poor Sleep'],
  Boosts: ['Flow State', 'Deep Sleep', 'Co-regulation', 'Nature/Sun', 'Special Interest', 'Stimming (Joy)']
};

export const QUICK_CONTEXT_ROWS = [
  { label: 'SENSORY', tags: ['Noisy', 'Bright', 'Crowded', 'Comfortable'] },
  { label: 'SOCIAL', tags: ['Alone', 'With people', 'Masking', 'Meeting/call'] },
  { label: 'BODY', tags: ['Tired', 'Wired', 'Pain', 'Hungry', 'Caffeine', 'Meds changed'] },
  { label: 'ROUTINE', tags: ['Normal day', 'Disrupted routine', 'Deadline', 'Waiting', 'Transition'] }
];

export const FULL_LOG_SECTIONS = [
  { id: 'sleep', label: "Last night's sleep?", tags: ['Well', 'Okay', 'Badly', 'Broken', "Didn't sleep"] },
  { id: 'substances', label: 'Today so far?', tags: ['Caffeine', 'Alcohol (last night)', 'Meds taken', 'Meds missed', 'Energy drink', 'None'] },
  { id: 'body', label: 'Body right now?', tags: ['Hungry', 'Dehydrated', 'Pain', 'Tired', 'Wired', 'Exercised today', 'Period', 'Fine'] },
  { id: 'sensory', label: 'Sensory load?', tags: ['Noisy', 'Bright', 'Crowded', 'Uncomfortable temp', 'Bad smells', 'Comfortable'] },
  { id: 'social', label: 'Social load?', tags: ['Alone', 'With people', 'Masking', 'Meeting', 'Conflict', 'Small talk', 'Fine'] },
  { id: 'routine', label: 'Day structure?', tags: ['Normal', 'Disrupted', 'Deadline', 'Waiting', 'Travel', 'Transition', 'Unstructured'] }
];

export const MODIFIER_CATEGORIES = [
  { name: 'SUBSTANCES', items: ['Caffeine', 'Alcohol', 'Meds taken', 'Meds wearing off', 'Nicotine', 'Cannabis', 'Sugar spike'] },
  { name: 'PHYSIOLOGICAL', items: ['Period/PMS', 'Illness', 'Pain', 'Hunger', 'Dehydration', 'Sleep-deprived', 'Post-exercise'] },
  { name: 'SOCIAL', items: ['Masking', 'Post-social', 'Anticipating social', 'In conflict', 'Alone (chosen)', 'Alone (not chosen)'] },
  { name: 'ENVIRONMENTAL', items: ['Traveling', 'New place', 'Weather change'] },
  { name: 'INTERNAL', items: ['Ruminating', 'Hyperfocusing', 'Executive function crash'] }
];
