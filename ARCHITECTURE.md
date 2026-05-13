# MemOS Architecture Diagram

## System Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          MemOS Adaptive Memory OS                        │
│                     (Interactive Simulation & Visualization)             │
└─────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                              DATA LAYER                                   │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│  Personas (6 contexts):                                                  │
│  ├─ Work        (Aggressive mode, 82% battery)                           │
│  ├─ Commute     (Balanced mode, 61% battery)                             │
│  ├─ Call        (Balanced mode, 75% battery)                             │
│  ├─ Weekend     (Aggressive mode, 94% battery)                           │
│  ├─ Low Battery (Conservative mode, 12% battery)                         │
│  └─ New Device  (Bootstrap mode, 100% battery)                           │
│                                                                            │
│  Per-Persona Data:                                                       │
│  ├─ Apps State       → RAM allocation, state (hot/warm/cold)             │
│  ├─ AI Agents        → Galaxy AI, Bixby, Gemini Nano budgets             │
│  ├─ Cache Metrics    → Hit rate, evictions, load time                    │
│  ├─ KPI Values       → Memory usage, reserved, preloaded apps            │
│  ├─ Intent Graph     → App nodes + edges (relationship network)          │
│  └─ Decision Logs    → System events (info/warn/success/alert)           │
│                                                                            │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                        STATE MANAGEMENT LAYER                             │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│  Global State:                                                           │
│  ├─ stepIdx     → Current persona step (0-6)                             │
│  ├─ current     → Active persona key                                     │
│  ├─ logTs       → Cumulative log timestamp                               │
│  ├─ simSeconds  → Simulation uptime                                      │
│  └─ ph (Pareto) → Historical benefit/cost/reward arrays                  │
│                                                                            │
│  Transitions:                                                            │
│  ├─ nextStep()    → Advance to next persona sequentially                 │
│  ├─ jumpTo(key)   → Jump to specific persona                             │
│  └─ resetSim()    → Clear all state, restart from 'work'                 │
│                                                                            │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                         VISUALIZATION LAYER                               │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │                         SIDEBAR (Left)                            │   │
│  ├──────────────────────────────────────────────────────────────────┤   │
│  │ ┌─ Device Info ────────────────────────────────────────────────┐ │   │
│  │ │ Avatar: M  Device: Galaxy S24 Ultra  Status: ● RUNNING       │ │   │
│  │ └────────────────────────────────────────────────────────────── │   │
│  │ ┌─ Memory KPIs ─────────────────────────────────────────────────┐ │   │
│  │ │ Total RAM: 12 GB  Used: 7.2 GB  Reserved: 1.8 GB             │ │   │
│  │ └────────────────────────────────────────────────────────────── │   │
│  │ ┌─ Context KPIs ────────────────────────────────────────────────┐ │   │
│  │ │ Persona: Work  Battery: 82%  Mode: Aggressive  Uptime: T+0s   │ │   │
│  │ └────────────────────────────────────────────────────────────── │   │
│  │ ┌─ Battery Gauge ────────────────────────────────────────────────┐ │   │
│  │ │ [████████████░░░] 82% · Aggressive Pre-loading                │ │   │
│  │ └────────────────────────────────────────────────────────────── │   │
│  │ ┌─ Prediction ──────────────────────────────────────────────────┐ │   │
│  │ │ Next: Meet [████████████░░░░] 87% confidence                  │ │   │
│  │ └────────────────────────────────────────────────────────────── │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                            │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │                      MAIN CONTENT (Center/Right)                 │   │
│  ├──────────────────────────────────────────────────────────────────┤   │
│  │                                                                   │   │
│  │ [Work] [Commute] [Call] [Interruption] [Weekend] [Low Battery]   │   │
│  │  ^Tab Navigation                                                 │   │
│  │                                                                   │   │
│  │  ┌─ Two-Column Layout ──────────────────────────────────────┐   │   │
│  │  │                                                            │   │   │
│  │  │ COL 1: App Memory State          COL 2: Intent & AI       │   │   │
│  │  │ ├─ List of Apps                  ├─ Intent Graph (Canvas) │   │   │
│  │  │ │  • Slack    [HOT]  320MB        │  [NODE GRAPH]         │   │   │
│  │  │ │  • Chrome   [HOT]  480MB        │                       │   │   │
│  │  │ │  • Gmail    [HOT]  210MB        ├─ AI Agent Budgets     │   │   │
│  │  │ │  • Meet     [WARM] 180MB        │  • Galaxy AI  75%      │   │   │
│  │  │ │  • Calendar [WARM] 90MB         │  • Bixby      43%      │   │   │
│  │  │ │  • YouTube  [COLD] —            │  • Gemini Nano 33%     │   │   │
│  │  │ │                                 │                        │   │   │
│  │  │ ├─ Cache Metrics                  ├─ Energy-Memory Pareto │   │   │
│  │  │ │ Hit: 91%  Evictions: 2/min      │ [CANVAS CHART]        │   │   │
│  │  │ │ Avg Load: 38ms                  │                       │   │   │
│  │  │ │                                 │                       │   │   │
│  │  │ ├─ RAM Allocation Bar             │                       │   │   │
│  │  │ │ [SYS│AI│ HOT │ WARM │ FREE]    │                       │   │   │
│  │  │ │  15% 15%  25%   20%   25%       │                       │   │   │
│  │  │ │                                 │                       │   │   │
│  │  └─────────────────────────────────────────────────────────────┘   │   │
│  │                                                                   │   │
│  │  ┌─ Decision Log ────────────────────────────────────────────┐   │   │
│  │  │ [SUCCESS] +1.2s [cache] Pre-loaded Meet (180 MB)          │   │   │
│  │  │ [INFO]    +1.5s [graph]  Work persona detected…          │   │   │
│  │  │ [SUCCESS] +2.0s [agent]  Galaxy AI allocated 900 MB       │   │   │
│  │  │ [INFO]    +2.3s [energy] Battery 82% · Aggressive mode    │   │   │
│  │  └───────────────────────────────────────────────────────────┘   │   │
│  │                                                                   │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                            │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │           BOTTOM NAVIGATION BAR                                   │   │
│  │  [↺ Reset] ┌─────────────────────────┐ [→] Next   1 / 7          │   │
│  │            │                         │                            │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                            │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                       RENDERING ENGINE LAYER                              │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│  Core Rendering Functions:                                              │
│  ├─ render(key)           → Master render orchestrator                  │
│  │  ├─ Update KPIs (DOM)                                                │
│  │  ├─ Render App List                                                  │
│  │  ├─ Render AI Agents                                                 │
│  │  ├─ Update Cache Stats                                               │
│  │  ├─ drawGraph(key)      → Canvas: Intent graph (nodes + edges)       │
│  │  ├─ pushPareto()        → Append benefit/cost/reward to history      │
│  │  ├─ drawPareto()        → Canvas: Energy-Memory tradeoff chart       │
│  │  ├─ addLogs()           → Staggered log entry animation (250ms)      │
│  │  └─ Update active tab                                                │
│  │                                                                        │
│  │  Canvas Drawing:                                                     │
│  │  ├─ Intent Graph Canvas (340×200)                                    │
│  │  │  └─ Nodes (circle, size by state)                                │
│  │  │  └─ Edges (app relationships)                                    │
│  │  │  └─ Colors: Orange (hot), Yellow (warm), Gray (cold)             │
│  │  │                                                                    │
│  │  └─ Pareto Canvas (340×80)                                           │
│  │     └─ 3 lines (benefit/cost/reward)                                 │
│  │     └─ Scrolling history (max 18 points)                             │
│  │                                                                        │
│  │  DOM Updates:                                                        │
│  │  ├─ Batch textContent updates for KPIs                              │
│  │  ├─ Template-based innerHTML for lists                               │
│  │  ├─ Color-coded status badges                                        │
│  │  └─ Dynamic RAM bar width calculation                                │
│  │                                                                        │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                        INTERACTION LAYER                                  │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│  User Actions:                                                          │
│  ├─ [↺ Reset]           → resetSim()       (clear all state)             │
│  ├─ [→ Next]            → nextStep()       (advance persona)             │
│  ├─ Tab Click           → jumpTo(key)      (direct persona jump)         │
│  └─ Auto-update (1s)    → Simulation time update + Pareto refresh        │
│                                                                            │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                          DATA FLOW DIAGRAM                                │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│  User Action                                                             │
│      ↓                                                                    │
│  nextStep() / jumpTo(key) / resetSim()                                   │
│      ↓                                                                    │
│  Update State: stepIdx, current, logTs, simSeconds, Pareto history       │
│      ↓                                                                    │
│  render(key) - Main Orchestrator                                         │
│      ↓                                                                    │
│  ├─ Fetch DATA[key] from global                                          │
│  ├─ Query DOM elements                                                   │
│  ├─ Update text content (KPIs, badges)                                   │
│  ├─ Generate HTML (apps, agents)                                         │
│  ├─ Call drawGraph() → Canvas                                            │
│  ├─ Call pushPareto() → State                                            │
│  ├─ Call drawPareto() → Canvas                                           │
│  ├─ Call addLogs() → Stagger entries 250ms apart                         │
│  └─ Update active tab UI                                                 │
│      ↓                                                                    │
│  Browser Renders Updated DOM + Redraws Canvas                            │
│      ↓                                                                    │
│  User Sees New Persona State                                             │
│                                                                            │
│  Parallel: Every 1000ms                                                  │
│  ├─ Increment simSeconds                                                 │
│  ├─ Update 'T+Xs' display                                                │
│  └─ Every 8s: pushPareto() + drawPareto()                                │
│                                                                            │
└──────────────────────────────────────────────────────────────────────────┘
```

## Component Interactions

### State Transitions
```
┌─────────────┐     ┌─────────┐     ┌──────┐     ┌───────────┐
│   Work      │────▶│ Commute │────▶│ Call │────▶│ Weekend   │
│ (Aggressive)│     │(Balanced)│    │(Balanced) │(Aggressive)│
└─────────────┘     └─────────┘     └──────┘     └───────────┘
      ▲                                                  │
      │                                                  ▼
      │                         ┌──────────────────────────┐
      │                         │   New Device (Bootstrap) │
      │                         │     (Aggressive)         │
      │                         └──────────────────────────┘
      │                                  │
      └──────────────────────────────────┘
              (via Low Battery)
```

### Key Data Structures

**Persona Object:**
```javascript
{
  persona: string,          // Name of the context
  battery: number,          // Battery level 0-100%
  mode: string,             // Aggressive/Balanced/Conservative
  seg: {                    // RAM segment percentages
    sys: number,            // System reserved
    ai: number,             // AI agent reserved
    hot: number,            // Hot cache
    warm: number,           // Warm cache
    free: number            // Free/available
  },
  apps: Array<App>,         // App states with RAM usage
  agents: Array<Agent>,     // AI agent budgets & status
  pred: {app, conf},        // Prediction (next app + confidence)
  cache: {hit, evict, load},// Cache metrics
  kpi: {used, reserved, preloaded}, // KPI values
  graphNodes: Array,        // Canvas nodes for intent graph
  graphEdges: Array,        // Canvas edges (pairs of indices)
  logs: Array<LogEntry>     // Decision log entries
}
```

## Technology Stack
- **Framework:** Vanilla JavaScript (no dependencies)
- **DOM:** HTML5 structure, CSS3 styling, CSS Grid/Flexbox
- **Graphics:** HTML5 Canvas (2x: Intent graph + Pareto chart)
- **State:** Global JavaScript objects (DATA, current, stepIdx, etc.)
- **Animation:** DOM transitions + Canvas redraw loops
- **Fonts:** Google Fonts (Inter + JetBrains Mono)

## Performance Notes
- Canvas redraws on every persona change + every 8s for Pareto
- Log entries stagger with 250ms delay for visual effect
- Pareto history capped at 18 points (FIFO rotation)
- Single pass DOM updates per render cycle
- No external API calls or backend dependencies
