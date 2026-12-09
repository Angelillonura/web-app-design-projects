# SYSTEM ARCHITECTURE & DATA FLOW SCHEMA (SCROLL SPECIFICATION)

```
========================================================================================
                                SCROLL ARCHITECTURE MAP
========================================================================================

 [ INDUSTRIAL OPERATOR UI ]
           │
           ▼
 ┌────────────────────────────────────────────────────────────────────────────────────┐
 │  INDEX.HTML (DOM Structure & Modal Mounts)                                         │
 ├────────────────────────────────────────────────────────────────────────────────────┤
 │  [UI Regions]                                                                      │
 │   ├── Control Panel Header ─> Matrix Dimensions & Operational Presets              │
 │   ├── Matrix Canvas Container ─> Dynamic SVG/CSS Node Grid                         │
 │   └── Telemetry Sidebar  ─> Signal Monitors, Active Counts & JSON Export           │
 └─────────────────────────┬──────────────────────────────────────────────────────────┘
                           │
                           ▼
 ┌────────────────────────────────────────────────────────────────────────────────────┐
 │  JAVASCRIPT CONTROLLER (`app.js`)                                                  │
 ├────────────────────────────────────────────────────────────────────────────────────┤
 │   State Store:      MatrixState = { rows: N, cols: M, nodes: Map<id, state> }      │
 │   Event Dispatcher: Grid Cell Clicks, Slider Tweaks, Mode Changes                   │
 │   Render Engine:    Redraw Matrix Nodes & Update Status Counters                   │
 └─────────────────────────┬──────────────────────────────────────────────────────────┘
                           │
                           ▼
 ┌────────────────────────────────────────────────────────────────────────────────────┐
 │  VANILLA CSS LAYOUT & THEME SYSTEM (`style.css`)                                   │
 ├────────────────────────────────────────────────────────────────────────────────────┤
 │   CSS Variables:   Dark Theme Palette, Glow Effects, Status Colors                 │
 │   Layout System:   CSS Grid Template Areas & Responsive Media Queries              │
 └────────────────────────────────────────────────────────────────────────────────────┘
========================================================================================
```

## Component Scroll Stack
1. `index.html` -> Main DOM container layout & modal dialog templates.
2. `style.css` -> Visual design tokens, dark glassmorphism styling, CSS grid.
3. `app.js` -> Matrix state machine, cell toggle handlers, JSON import/export.
