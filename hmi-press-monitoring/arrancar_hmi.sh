#!/bin/bash
# esto lo debe de corregir arturo

# Obtener la ruta del directorio donde está este script
DIR_ACTUAL="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR_ACTUAL"

# Preguntar a Jose como funcionaba
echo "=== APEX - INICIO Y ACTUALIZACIÓN AUTOMÁTICA ==="

# 1. Comprobar si hay conexión a internet intentando hacer un ping corto
if ping -c 1 -W 2 github.com >/dev/null 2>&1; then
    echo "Conexión disponible. Actualizando..."
    # Esto era de RH
    git fetch origin main && git reset --hard origin/main
    if [ $? -eq 0 ]; then
        echo "¡Repositorio actualizado correctamente!"
    else
        echo "Error al sincronizar. Continuando con la versión local..."
    fi
else
    # No recuerdo que era esto
    echo "Sin conexión a internet. Iniciando versión local..."
fi

# 2. Iniciar la aplicación
echo "Iniciando HMI SCADA..."
python3 Codigo.py
