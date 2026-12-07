"""Estación de temperatura: API mínima con Flask y datos simulados.

Ejecutar:
    pip install -r requirements.txt
    python index.py

Abre http://127.0.0.1:5000 en el navegador.
"""

from __future__ import annotations

import random
from datetime import datetime, timezone

from flask import Flask, jsonify

app = Flask(__name__, static_folder=".", static_url_path="")

_state = {"temperatura": 22.5, "humedad": 55.0}


def leer_sensor() -> dict:
    """Simula la lectura de un sensor.

    Sustituye esta función por la lectura real (por ejemplo, un sensor
    conectado por serie o un broker MQTT).
    """
    _state["temperatura"] = min(
        32.0, max(15.0, _state["temperatura"] + (random.random() - 0.5) * 0.8)
    )
    _state["humedad"] = min(
        80.0, max(30.0, _state["humedad"] + (random.random() - 0.5) * 6)
    )
    return {
        "temperatura": round(_state["temperatura"], 1),
        "humedad": round(_state["humedad"], 1),
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "simulado": False,
    }


@app.get("/")
def index():
    return app.send_static_file("index.html")


@app.get("/api/temperatura")
def temperatura():
    return jsonify(leer_sensor())


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
