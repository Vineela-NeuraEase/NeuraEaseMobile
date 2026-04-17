import React, { useState, useEffect } from 'react';
import { Home, MessageSquare, List, Hexagon, Settings, HelpCircle, Activity, X, Check } from 'lucide-react';
import { getEngineState, getStateColor, submitUserLog, confirmIntervention, setEngineContext } from './engine';
import { SMART_PROMPTS } from './data';
import { generateMockTimeline } from './data';
import Orb from './components/orb/Orb';
import FocusMode from './components/overlays/FocusMode';
import ForecastOverlay from './components/overlays/ForecastOverlay';
import InterventionLibrary from './components/overlays/InterventionLibrary';
import LogMenu from './components/overlays/LogMenu';
import SettingsMenu from './components/overlays/SettingsMenu';
import ModifierSheet from './components/overlays/ModifierSheet';
import SignalsScreen from './screens/SignalsScreen';
import AgentScreen from './screens/AgentScreen';
import OnboardingFlow from './components/onboarding/OnboardingFlow';
import { EngineOutput, Intervention, UserContext, SystemState } from './types';

function App() {
  // --- Core State ---
  const [data, setData] = useState<EngineOutput | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'agent' | 'signals'>('home');
  const [manualContext, setManualContext] = useState<UserContext>('home');
  const [lowPowerMode, setLowPowerMode] = useState(false);

  // --- Overlay State ---
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [isForecastOpen, setIsForecastOpen] = useState(false);
  const [isCheckInOpen, setIsCheckInOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isModifierSheetOpen, setIsModifierSheetOpen] = useState(false);
  const [activeIntervention, setActiveIntervention] = useState<Intervention | null>(null);

  // --- Onboarding ---
  const [showWelcome, setShowWelcome] = useState(() => !localStorage.getItem('neuraease_intro_seen'));

  // --- Modifiers & Prompts ---
  const [activeModifiers, setActiveModifiers] = useState<string[]>(['Caffeine', 'Masking']);
  const [activePromptId, setActivePromptId] = useState<string | null>(null);
  const [smartPromptIndex, setSmartPromptIndex] = useState(-1);
  const [showPromptInsight, setShowPromptInsight] = useState(false);
  const [isModeA, setIsModeA] = useState(true);

  // --- Timeline ---
  const [timelineEntries, setTimelineEntries] = useState<any[]>([]);

  // --- Debug ---
  const [debugStateIndex, setDebugStateIndex] = useState(-1);
  const DEBUG_STATES = [SystemState.Regulated, SystemState.Active, SystemState.Overwhelmed, SystemState.Shutdown, SystemState.Learning];

  // === EFFECTS ===
  useEffect(() => { setTimelineEntries(generateMockTimeline()); }, []);
  useEffect(() => { setData(getEngineState()); const i = setInterval(() => setData(getEngineState()), 1000); return () => clearInterval(i); }, []);
  useEffect(() => { setEngineContext(manualContext); }, [manualContext]);
  useEffect(() => { setLowPowerMode(data?.state === SystemState.Shutdown); }, [data?.state]);

  // === HANDLERS ===
  const activePromptData = SMART_PROMPTS.find(p => p.id === activePromptId);

  const cycleSmartPrompt = () => {
    setSmartPromptIndex(prev => {
      const next = (prev + 1) % (SMART_PROMPTS.length + 1);
      if (next === SMART_PROMPTS.length) { setActivePromptId(null); return -1; }
      setActivePromptId(SMART_PROMPTS[next].id);
      return next;
    });
  };

  const handlePromptSubmit = (response: string) => {
    if (!activePromptData) return;
    setTimelineEntries(prev => [{ id: Math.random().toString(), type: 'Smart prompts', color: 'bg-amber-500', icon: HelpCircle, title: `${activePromptData.text} — ${response}`, why: `WHY: ${activePromptData.trigger}`, date: new Date(), time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) }, ...prev]);
    setShowPromptInsight(true);
    setTimeout(() => { setActivePromptId(null); setShowPromptInsight(false); }, 3000);
  };

  const handleReset = () => { localStorage.removeItem('neuraease_intro_seen'); localStorage.removeItem('neuraease_quiet_info_seen'); window.location.reload(); };

  const displayData = debugStateIndex >= 0 && data ? { ...data, state: DEBUG_STATES[debugStateIndex] } : data;
  if (!displayData) return null;

  const getSystemMessage = (state: SystemState) => {
    const msgs: Record<SystemState, string> = {
      [SystemState.Regulated]: 'Energy flow is balanced.',
      [SystemState.Active]: 'System running hot. Activation rising.',
      [SystemState.Overwhelmed]: 'Capacity depleted.',
      [SystemState.Shutdown]: 'System offline. Recovery mode.',
      [SystemState.Learning]: 'Collecting baseline data. Your system is calibrating.',
    };
    return msgs[state] ?? '';
  };

  return (
    <div className={`bg-[#0b1121] text-slate-200 font-sans selection:bg-primary/30 h-[100dvh] w-[100dvw] overflow-hidden relative transition-colors duration-1000 ${lowPowerMode ? 'brightness-75 saturate-50' : ''}`}>

      {/* === OVERLAYS === */}
      {showWelcome && <OnboardingFlow onComplete={() => { localStorage.setItem('neuraease_intro_seen', 'true'); setShowWelcome(false); }} />}
      {activeIntervention && <FocusMode intervention={activeIntervention} onComplete={() => { confirmIntervention(activeIntervention.id); setData(getEngineState()); setActiveIntervention(null); }} onCancel={() => setActiveIntervention(null)} />}
      <ForecastOverlay isOpen={isForecastOpen} onClose={() => setIsForecastOpen(false)} data={data!} />
      <InterventionLibrary isOpen={isLibraryOpen} onClose={() => setIsLibraryOpen(false)} onSelect={(i) => setActiveIntervention(i)} currentState={displayData.state} currentContext={manualContext} />
      <ModifierSheet isOpen={isModifierSheetOpen} onClose={() => setIsModifierSheetOpen(false)} activeModifiers={activeModifiers} toggleModifier={(m) => setActiveModifiers(p => p.includes(m) ? p.filter(x => x !== m) : [...p, m])} />
      <LogMenu isOpen={isCheckInOpen} onClose={() => setIsCheckInOpen(false)} initialState={isModeA ? displayData.state : null} onLog={(state, tags, isFull, fullData) => { submitUserLog(state, tags, isFull, fullData); setData(getEngineState()); }} />
      <SettingsMenu isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} onReset={handleReset} />

      {/* === BACKGROUND === */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 opacity-15 animate-pulse-slow transition-colors duration-[3000ms] ease-in-out" style={{ background: `radial-gradient(circle at center, ${getStateColor(displayData.state)} 0%, transparent 70%)` }} />
      </div>

      {/* === ORB === */}
      <Orb state={displayData.state} scrollProgress={0} signalQuality={displayData.confidence} onCalibrationTrigger={() => setIsCheckInOpen(true)} lowPowerMode={lowPowerMode} />

      {/* === HEADER === */}
      <div className="fixed top-6 left-6 z-50 pointer-events-none mix-blend-screen">
        <div className="flex items-center gap-2 opacity-50">
          <Hexagon size={14} className="text-primary animate-spin-slow" />
          <span className="text-[10px] font-mono tracking-widest text-primary">NeuraEase V1</span>
        </div>
      </div>
      <div className="fixed top-6 right-6 z-50 pointer-events-auto flex items-start gap-3">
        <button onClick={() => setIsSettingsOpen(true)} className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 transition-all group backdrop-blur-sm">
          <Settings size={14} className="text-slate-300 group-hover:text-primary transition-colors" />
        </button>
        <div className="flex flex-col items-end pointer-events-none mix-blend-screen hidden md:flex">
          <span className="text-[10px] font-mono tracking-widest text-slate-400">Signal Confidence</span>
          <div className="flex items-center gap-1">
            <div className={`h-1.5 w-1.5 rounded-full ${displayData.confidence > 0.8 ? 'bg-primary' : 'bg-red-500'} animate-pulse`} />
            <span className="text-xs font-bold text-slate-200">{Math.round(displayData.confidence * 100)}%</span>
          </div>
        </div>
      </div>

      {/* === HOME SCREEN === */}
      {activeTab === 'home' && (
        <section className="fixed inset-0 h-[100dvh] w-full flex flex-col items-center justify-center p-6 relative z-10">
          <div className="text-center max-w-lg w-full mt-[-8vh] flex flex-col items-center">

            {/* Micro-Forecast Bar */}
            {displayData.state !== SystemState.Learning && displayData.state !== SystemState.Shutdown && (
              <div onClick={() => setIsForecastOpen(true)} className="flex items-center justify-center gap-3 cursor-pointer group py-2 px-6 mb-8 relative -translate-y-12 rounded-full bg-transparent hover:bg-white/5 transition-colors z-20 animate-fade-in-up">
                {[3, 2, 1].map(offset => {
                  const hist = displayData.recoveryHistory;
                  let color = 'bg-[#00B5AD]';
                  if (hist?.length) { const p = hist[Math.max(0, hist.length - 1 - offset * 4)]; if (p) { if (p.capacity < 0.4 && p.load < 0.3) color = 'bg-[#6C5CE7]'; else if (p.load > p.capacity || p.capacity < 0.2) color = 'bg-[#E67E22]'; else if (p.load > 0.5) color = 'bg-[#F5A623]'; } }
                  return (<div key={`past-${offset}`} className="flex flex-col items-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity"><div className={`w-4 h-1.5 rounded-full ${color}`} /><span className="text-[9px] font-bold font-mono text-slate-400">-{offset}h</span></div>);
                })}
                <div className="flex flex-col items-center gap-2 mx-3">
                  <div className="w-6 h-1.5 rounded-full ring-[1px] ring-white/30 ring-offset-1 ring-offset-[#0b1121] shadow-[0_0_8px_rgba(255,255,255,0.2)]" style={{ backgroundColor: getStateColor(displayData.state) }} />
                  <span className="text-[9px] font-bold font-mono text-[#00B5AD] drop-shadow-[0_0_4px_rgba(0,181,173,0.3)]">NOW</span>
                </div>
                {displayData.fragilityForecast.slice(0, 3).map((h, i) => {
                  let color = 'bg-[#00B5AD]';
                  if (h.status === 'Caution') color = 'bg-[#F5A623]';
                  if (h.status === 'Fragile') color = 'bg-[#E67E22]';
                  return (<div key={`fut-${i}`} className="flex flex-col items-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity"><div className={`w-4 h-1.5 rounded-full ${color}`} /><span className="text-[9px] font-bold font-mono text-slate-400">+{i + 1}h</span></div>);
                })}
              </div>
            )}

            {/* State Display */}
            <div onClick={() => setIsForecastOpen(true)} className="group relative flex flex-col items-center transition-all cursor-pointer outline-none z-50 hover:scale-105 active:scale-95 duration-200" role="button" tabIndex={0}>
              <h1 className="relative text-5xl md:text-7xl font-bold mb-2 tracking-tighter drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] text-center transition-colors duration-500 leading-none" style={{ color: getStateColor(displayData.state) }}>{displayData.state}</h1>
              <p className="text-sm md:text-base font-medium tracking-wide opacity-90 text-slate-200">{getSystemMessage(displayData.state)}</p>
            </div>

            {/* Actions */}
            <div className="mt-8 mb-6 flex flex-col items-center gap-3 animate-fade-in-up relative z-20">
              <button onClick={() => setIsCheckInOpen(true)} className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 hover:border-primary/50 transition-all group shadow-lg">
                <div className={`w-2 h-2 rounded-full ${displayData.confidence > 0.8 ? 'bg-green-500' : 'bg-slate-500'} group-hover:animate-pulse`} />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">CHECK IN</span>
              </button>
              <button onClick={() => setIsModifierSheetOpen(true)} className="px-4 py-1.5 rounded-full bg-transparent hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400 hover:text-slate-200 mb-2">
                MODIFIERS · {activeModifiers.length}
              </button>
            </div>

            {/* Smart Prompt */}
            {activePromptData && (
              <div className="w-full max-w-md animate-fade-in-up mt-12 relative z-20">
                {showPromptInsight ? (
                  <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-2xl">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4 animate-bounce"><Check size={24} className="text-primary" /></div>
                    <h3 className="text-sm font-bold text-white mb-1">Logged. Your system is learning.</h3>
                    <p className="text-xs text-slate-300">12 readings collected so far.</p>
                  </div>
                ) : (
                  <div className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden relative flex shadow-2xl">
                    <div className="w-1 shrink-0" style={{ backgroundColor: activePromptData.color }} />
                    <div className="p-4 flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2"><Activity size={16} className="text-slate-300" /><h4 className="text-sm font-bold text-white leading-tight">{activePromptData.text}</h4></div>
                        <button onClick={() => setActivePromptId(null)} className="text-slate-400 hover:text-white p-1"><X size={14} /></button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activePromptData.options.map(o => (<button key={o} onClick={() => handlePromptSubmit(o)} className="px-3 py-1.5 rounded-full text-xs font-medium bg-black/40 border border-white/10 text-[#E0E0E0] hover:bg-white/10 hover:text-white transition-colors">{o}</button>))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {activeTab === 'agent' && <AgentScreen state={displayData.state} />}
      {activeTab === 'signals' && <SignalsScreen timelineEntries={timelineEntries} />}

      {/* === DEBUG BAR === */}
      <div className="fixed bottom-16 left-0 right-0 p-2 bg-black/60 backdrop-blur-md border-t border-white/10 z-40 flex flex-wrap items-center justify-center gap-2">
        <span onClick={() => setIsModeA(p => !p)} className="text-[9px] font-bold uppercase tracking-widest text-slate-500 mr-2 cursor-pointer hover:text-white">DEBUG ({isModeA ? 'A' : 'B'})</span>
        <button onClick={() => setDebugStateIndex(p => (p + 1) % DEBUG_STATES.length)} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase font-bold text-slate-300 hover:bg-white/10 transition-colors">⊙ STATES: {debugStateIndex >= 0 ? DEBUG_STATES[debugStateIndex] : 'AUTO'}</button>
        <button onClick={cycleSmartPrompt} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase font-bold text-slate-300 hover:bg-white/10 transition-colors">PROMPT: {smartPromptIndex >= 0 ? `P${smartPromptIndex}` : 'OFF'}</button>
      </div>

      {/* === BOTTOM NAV === */}
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-[#0b1121] border-t border-white/5 z-50 flex items-center justify-around px-4">
        {([['home', Home, 'Home'], ['agent', MessageSquare, 'Agent'], ['signals', List, 'Signals']] as const).map(([tab, Icon, label]) => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === tab ? 'text-[#00B5AD]' : 'text-[#636E72]'}`}>
            <Icon size={20} /><span className="text-[9px] font-bold tracking-widest uppercase">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
