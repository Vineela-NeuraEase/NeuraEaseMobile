import { MessageSquare, Lightbulb, ArrowDown, CheckCircle, HelpCircle, Target, Bookmark } from 'lucide-react';

export function generateMockTimeline() {
  const today = new Date();
  const daysAgo = (n: number) => { const d = new Date(today); d.setDate(d.getDate() - n); return d; };

  return [
    { id: '1', type: 'Agent notes', color: 'bg-purple-500', icon: MessageSquare, title: 'Agent logged: caffeine at 4pm', why: 'WHY: Extracted from conversation', date: today, time: '4:00 PM' },
    { id: 't1', type: 'Discoveries', color: 'bg-yellow-500', icon: Lightbulb, title: 'Your system runs 22% higher in the afternoon.', why: 'WHY: 14-day pattern, confidence 78%', date: today, time: '2:30 PM' },
    { id: 't2', type: 'State changes', color: 'bg-blue-500', icon: ArrowDown, title: 'Regulated → Active at 2:14 PM (3h 20m in Regulated)', why: 'WHY: Post-meeting recovery + afternoon circadian dip', date: today, time: '2:14 PM' },
    { id: 't3', type: 'Check-ins', color: 'bg-green-500', icon: CheckCircle, title: 'Checked in: Active — Noisy, Masking, Caffeine', why: 'WHY: User-reported context tags', date: today, time: '2:10 PM' },
    { id: 't4', type: 'Agent notes', color: 'bg-purple-500', icon: MessageSquare, title: 'Agent logged: social masking — video call, unfamiliar participant, 90min', why: 'WHY: Extracted from Agent conversation', date: today, time: '2:05 PM' },
    { id: 't5', type: 'Smart prompts', color: 'bg-amber-500', icon: HelpCircle, title: 'Is the noise bothering you? — Yes', why: 'WHY: Ambient noise 72dB, above your 68dB threshold', date: today, time: '1:45 PM' },
    { id: 't6', type: 'State changes', color: 'bg-blue-500', icon: ArrowDown, title: 'Returned to Regulated after 2h 15m in Active.', why: 'WHY: Natural recovery, no intervention', date: today, time: '11:30 AM' },
    { id: '2', type: 'Smart prompts', color: 'bg-amber-500', icon: HelpCircle, title: 'How did you sleep? — Badly', why: 'WHY: Morning window check-in', date: today, time: '9:15 AM' },
    { id: 't7', type: 'Anomaly attributions', color: 'bg-coral-500', icon: Target, title: 'System detected mismatch: you said Regulated but sensors read Active for 40 min.', why: 'WHY: HR elevated 8bpm above baseline for 30min', date: today, time: '9:15 AM' },
    { id: 't8', type: 'State changes', color: 'bg-blue-500', icon: ArrowDown, title: 'Active → Regulated at 9:00 AM', why: 'WHY: Morning routine completed', date: today, time: '9:00 AM' },
    { id: 't9', type: 'Agent notes', color: 'bg-purple-500', icon: MessageSquare, title: 'Agent logged: sleep debt — 5.5 hours, poor quality', why: 'WHY: Extracted from Agent conversation', date: today, time: '8:30 AM' },
    { id: 't10', type: 'Bookmarks', color: 'bg-slate-300', icon: Bookmark, title: 'Moment bookmarked', why: 'WHY: User-initiated timestamp', date: daysAgo(1), time: '4:15 PM' },
    { id: 't11', type: 'Check-ins', color: 'bg-green-500', icon: CheckCircle, title: 'Checked in: Regulated — Alone, Quiet', why: 'WHY: User-reported context tags', date: daysAgo(1), time: '2:00 PM' },
    { id: 't12', type: 'Smart prompts', color: 'bg-amber-500', icon: HelpCircle, title: 'Are you masking right now? — Yes', why: 'WHY: HR ↑ + Movement ↓ + Calendar event', date: daysAgo(2), time: '11:00 AM' },
    { id: '3', type: 'Check-ins', color: 'bg-green-500', icon: CheckCircle, title: 'Check-in: Active — Noisy, Caffeine', why: 'WHY: User-reported context tags', date: daysAgo(3), time: '2:00 PM' },
    { id: '5', type: 'State changes', color: 'bg-blue-500', icon: ArrowDown, title: 'Active → Regulated', why: 'WHY: Evening wind-down + movement ↓', date: daysAgo(4), time: '6:30 PM' },
    { id: '4', type: 'Discoveries', color: 'bg-yellow-500', icon: Lightbulb, title: 'Video calls >60min are your highest-cost social type', why: 'WHY: 30-day pattern, confidence 72%', date: daysAgo(5), time: '12:00 PM' },
    { id: 't13', type: 'Check-ins', color: 'bg-green-500', icon: CheckCircle, title: 'Checked in: Overwhelmed — Sensory overload', why: 'WHY: User-reported context tags', date: daysAgo(6), time: '5:30 PM' },
    { id: 't14', type: 'Discoveries', color: 'bg-yellow-500', icon: Lightbulb, title: 'Social events take 1.8 hours to recover from.', why: 'WHY: Consistent pattern over 3 weeks', date: daysAgo(6), time: '10:00 AM' },
    { id: 't15', type: 'Check-ins', color: 'bg-green-500', icon: CheckCircle, title: 'Checked in: Active — Traveling', why: 'WHY: User-reported context tags', date: daysAgo(12), time: '8:00 AM' }
  ];
}
