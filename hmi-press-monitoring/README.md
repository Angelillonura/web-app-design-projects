# Industrial Press HMI Monitoring & Telemetry System

## System Overview
The APEX Press Monitoring HMI is a Python PyQt5 desktop application engineered for real-time monitoring of industrial hydraulic presses, strain gauge pressure sensors, and stroke position encoders.

## System Architecture & Features
- **Real-Time Telemetry Dashboard**: Live pressure vs. displacement curve visualization using PyQtGraph.
- **Modbus RTU / Serial Interface**: RS485 communication protocol for press controller telemetry.
- **Alarm & Threshold Engine**: Visual alert triggers for over-pressure and stroke out-of-bounds conditions.
- **Export & Log Management**: Automatic CSV telemetry logging for quality assurance and SPC analysis.

## Setup & Launch Instructions
1. Install Python 3.10+ runtime environment.
2. Install required dependencies:
   `bash
   pip install PyQt5 pyqtgraph pyserial
   `
3. Run the primary HMI application:
   `bash
   python Codigo.py
   `
   Or execute the bash launcher: ./arrancar_hmi.sh
