# 🌡️ Estación de Temperatura

Dashboard web para visualizar temperatura y humedad en tiempo real, con una API
en Python (Flask) y una interfaz ligera en HTML, CSS y JavaScript.

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=flat-square&logo=flask&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

## ✨ Características

- Lectura periódica de la API cada 3 segundos.
- Tarjetas con temperatura, humedad y hora de la última lectura.
- Gráfica dinámica de las últimas 40 lecturas.
- Modo demo automático si la API no está disponible.
- Diseño responsive con estética *glassmorphism*.

## 📁 Estructura

```
estacion-temperatura/
├── index.html          # Interfaz del dashboard
├── css/style.css       # Estilos
├── script.js           # Lógica de cliente y gráfica
├── index.py            # API Flask (datos simulados)
├── requirements.txt    # Dependencias de Python
└── README.md
```

## 🚀 Puesta en marcha

```bash
python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python index.py
```

Abre <http://127.0.0.1:5000>.

> También puedes abrir `index.html` directamente: la interfaz usará datos
> simulados en el navegador.

## 🔌 Conectar un sensor real

Edita `leer_sensor()` en `index.py` y sustituye la simulación por la lectura de
tu sensor (serie, GPIO, MQTT, etc.). La API solo debe devolver:

```json
{
  "temperatura": 22.5,
  "humedad": 55.0,
  "timestamp": "2026-01-01T12:00:00+00:00",
  "simulado": false
}
```

## 📄 Licencia

Uso educativo y personal.
