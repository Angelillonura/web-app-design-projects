# Industrial Software: HMI Press Telemetry & Monitoring System Brief

## Work description
Develop an industrial Human-Machine Interface (HMI) desktop software application for real-time monitoring of industrial stamping and hydraulic presses. Construct a Python desktop application (`Codigo.py`, `Codigo_demo.py`) backed by an embedded SQLite database (`registros_prensa_demo.db`), featuring live sensor telemetry visualization, press cycle logging, operator alert displays, autostart background service scripts (`arrancar_hmi.sh`, `configurar_autostart_linux.py`), and desktop launcher configuration.

### Requirements
- **Software & Architecture:** Python 3, Tkinter/CustomTkinter GUI framework, multi-threading for continuous sensor poll loops, and SQLite3 database persistence.
- **HMI Dashboard Features:**
  - Real-time pressure, cycle rate, temperature, and maintenance status gauge displays.
  - Historical press log viewer with database query filtering and timestamp indexing.
  - Interactive operator input forms for shift data entry and error diagnostics.
- **Industrial Linux Deployment:** System startup scripts (`arrancar_hmi.sh`), autostart configuration utilities (`configurar_autostart_linux.py`), and desktop shortcut generators (`crear_acceso_directo_linux.py`).

## Provided material
- `inputs/Product_Owner_User_Stories_and_Specs.pdf`: Formal Product Owner requirement specification PDF containing Agile user stories, sprint schedule, milestone dates, and Definition of Done.
- `inputs/client_request.txt`: Client request document detailing industrial HMI monitoring specs, safety parameters, and sensor telemetry requirements.
- `inputs/architecture_scroll_schema.md`: SCROLL architecture map defining thread boundaries, SQLite schema, and Linux autostart kiosk layers.
- `assets/Logo APEX.png` & `assets/Logo Horizontal sin fondo.png`: Generic transparent brand logos.

## Deliverables
- `Codigo.py`: Primary production HMI application source code with SQLite database connection pools, telemetry GUI, and event handlers (113 KB).
- `Codigo_demo.py`: Simulation and demo mode HMI script featuring synthetic press sensor data generators (120 KB).
- `registros_prensa_demo.db`: Pre-populated SQLite database containing sample press execution logs and maintenance records (250 KB).
- `inputs/Product_Owner_User_Stories_and_Specs.pdf`: Product Owner backlog and sprint specification PDF document.
- `inputs/client_request.txt`: Client requirements brief document.
- `inputs/architecture_scroll_schema.md`: SCROLL architecture map and system thread diagram.
- `arrancar_hmi.sh` & `configurar_autostart_linux.py`: Shell startup script and Linux autostart configuration utility.
- `crear_acceso_directo_linux.py`: Desktop shortcut creation script for embedded Linux terminals.
- `requirements.txt`: Python package dependency specifications.
- `assets/`: Directory containing generic branding logos and image conversion helpers.
- `brief.md`: Technical project brief and system operational guidelines.

## Original Author Questions
1. **What did the client request?**
   The client requested a standalone HMI software monitoring interface for industrial press operators, featuring live sensor telemetry displays, automated SQLite database logging, shift management, and automated Linux startup integration.
2. **What are all the reasons this is a great deliverable?**
   This deliverable is a complete, production-grade Python industrial software package featuring dual execution modes (live hardware and simulation mode), pre-populated SQLite database, Product Owner specification PDFs, SCROLL system architecture diagrams, clean UI architecture, and Linux kiosk/autostart integration scripts.

## Project Timeline
Project-scale (3–14 days)
