# NeuraEase V1 — Frontend Prototype

Autonomic nervous system OS for neurodivergent adults. Vite + React + TypeScript + Tailwind v4.

## Quick Start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # Production build
npm run lint       # Type-check
```

## Architecture

```
src/
├── App.tsx                          # Root component — layout, routing, overlay orchestration
├── main.tsx                         # React entry point
├── index.css                        # Tailwind config, design tokens, custom animations
│
├── screens/                         # Full-page views (one per bottom-nav tab)
│   ├── AgentScreen.tsx              # Conversational agent with mock responses
│   └── SignalsScreen.tsx            # Timeline + Overview sub-tabs
│
├── components/
│   ├── orb/
│   │   └── Orb.tsx                  # 3D particle sphere (canvas), state-colored, interactive
│   ├── overlays/                    # Modal/sheet UI that layers on top of screens
│   │   ├── FocusMode.tsx            # Full-screen intervention runner with step timer
│   │   ├── ForecastOverlay.tsx      # System Analysis modal (Now + Data tabs)
│   │   ├── InterventionLibrary.tsx  # Smart recommendations + full catalog
│   │   ├── LogMenu.tsx              # Check-in flow (Quick 2-step + Full log)
│   │   ├── ModifierSheet.tsx        # Active modifier tags bottom sheet
│   │   └── SettingsMenu.tsx         # Control panel with sub-views
│   ├── onboarding/                  # First-run 5-screen boot sequence
│   │   ├── OnboardingFlow.tsx       # Step controller
│   │   ├── WelcomeOverlay.tsx       # Screen 1: System overview
│   │   ├── InputSourceScreen.tsx    # Screen 2: Phone vs wearable
│   │   ├── PermissionsScreen.tsx    # Screen 3: Health, notifications, motion
│   │   ├── MicroCalibrationScreen.tsx # Screen 4: Wake time + predictability
│   │   └── SystemBootTransition.tsx # Screen 5: Terminal boot animation
│   └── shared/                      # Reusable UI pieces
│       ├── ActionCard.tsx           # Intervention card with insight + CTA
│       └── SmartTerm.tsx            # Glossary-linked term with tap definition
│
├── engine/                          # Simulation brain (replace with real sensors in prod)
│   ├── index.ts                     # Public API: getEngineState, submitUserLog, etc.
│   ├── simulation.ts                # Physics model: load, capacity, sensor simulation
│   ├── state-machine.ts             # 5-state classifier + hysteresis + color map
│   ├── forecast.ts                  # 6-hour fragility projection
│   └── intervention-selector.ts     # Safety-filtered, context-aware selection
│
├── data/                            # All static content (ontologies, mock data)
│   ├── index.ts                     # Barrel export
│   ├── interventions.ts             # 12 interventions across 5 categories
│   ├── log-tags.ts                  # Check-in tags, modifier categories, full log sections
│   ├── smart-prompts.ts             # 9 anomaly-triggered prompts
│   ├── mock-timeline.ts             # 20 demo timeline entries
│   └── glossary.ts                  # Physiological term definitions
│
└── types/
    └── index.ts                     # All TypeScript interfaces and enums
```

## Key Design Decisions

**Separation of data from logic.** Interventions, tags, prompts, and glossary entries are pure data files.
The engine modules only contain algorithms. Components only contain UI. Nothing is mixed.

**Engine is modular.** When moving to real sensor input, replace `simulation.ts` with a real data bridge.
`state-machine.ts`, `forecast.ts`, and `intervention-selector.ts` remain unchanged.

**No duplicate files.** The original codebase had parallel `components/` and `src/components/` trees
with 17 orphaned files. This version has exactly one copy of everything.

**Screens are thin.** AgentScreen and SignalsScreen are self-contained page components.
App.tsx handles overlay state and tab routing only.

## Debug Controls

The debug bar at the bottom provides:
- **Mode A/B toggle** — Mode A pre-selects the engine state in check-in; Mode B is manual
- **State cycling** — Force any of the 5 system states
- **Smart prompt cycling** — Trigger each of the 9 prompts sequentially

## For the Developer

This is a **frontend prototype / visual spec**. The engine runs a physics simulation with random walks —
it is not connected to real sensors. When building the production app:

1. Replace `engine/simulation.ts` with real Sahha/Health/wearable data bridge
2. Add proper state management (React Context or Zustand) if complexity grows
3. Add routing (React Router) if deep linking is needed
4. The `data/` files are the source of truth for all content — edit there, not in components
