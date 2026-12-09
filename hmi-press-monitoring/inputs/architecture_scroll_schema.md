# SYSTEM ARCHITECTURE & DATA FLOW SCHEMA (SCROLL SPECIFICATION)

```
========================================================================================
                                SCROLL ARCHITECTURE MAP
========================================================================================

 [ INDUSTRIAL SENSORS / HARDWARE TELEMETRY ]
           │
           ▼
 ┌────────────────────────────────────────────────────────────────────────────────────┐
 │  PYTHON HMI APPLICATION ENGINE (`Codigo.py` / `Codigo_demo.py`)                    │
 ├────────────────────────────────────────────────────────────────────────────────────┤
 │  [Background Threads]                                                              │
 │   ├── Telemetry Poll Loop  ─> Reads Pressure, Temperature & Cycle Sensors          │
 │   └── DB Logger Thread     ─> Asynchronously Writes Telemetry to SQLite            │
 │  [Tkinter GUI Views]                                                               │
 │   ├── Gauges Window        ─> Real-Time Dial Indicators & Alarm Panels           │
 │   ├── Records Query View   ─> Historical Log Filter & Shift Summary Table          │
 │   └── Settings & Calib     ─> Sensor Zeroing & Operational Parameters              │
 └─────────────────────────┬──────────────────────────────────────────────────────────┘
                           │
                           ▼
 ┌────────────────────────────────────────────────────────────────────────────────────┐
 │  LOCAL EMBEDDED DATABASE (`registros_prensa_demo.db`)                              │
 ├────────────────────────────────────────────────────────────────────────────────────┤
 │   Tables: `registros`, `alertas`, `turnos`                                         │
 │   Storage: Local SQLite3 Engine with Indexed Timestamps                            │
 └─────────────────────────┬──────────────────────────────────────────────────────────┘
                           │
                           ▼
 ┌────────────────────────────────────────────────────────────────────────────────────┐
 │  LINUX KIOSK AUTOSTART LAYER                                                       │
 ├────────────────────────────────────────────────────────────────────────────────────┤
 │   Scripts: `arrancar_hmi.sh`, `configurar_autostart_linux.py`                      │
 │   Target:  X11/Wayland Desktop Auto-Launch on System Boot                          │
 └────────────────────────────────────────────────────────────────────────────────────┘
========================================================================================
```

## Component Scroll Stack
1. `Codigo.py` -> Production HMI Tkinter application logic and sensor loop.
2. `Codigo_demo.py` -> Simulation mode with synthetic signal generator.
3. `registros_prensa_demo.db` -> SQLite data storage for cycle logs.
4. `arrancar_hmi.sh` -> Shell script for Linux autostart boot trigger.
