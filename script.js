// Estación de temperatura: consulta la API y dibuja la gráfica.
// Si la API no está disponible, genera datos simulados en el navegador.

const API = "/api/temperatura";
const MAX_POINTS = 40;

const els = {
  temp: document.getElementById("temp"),
  hum: document.getElementById("hum"),
  time: document.getElementById("time"),
  hint: document.getElementById("temp-hint"),
  status: document.getElementById("status"),
  mode: document.getElementById("mode"),
  chart: document.getElementById("chart"),
  refresh: document.getElementById("refresh"),
};

const history = [];
let simulated = 22 + Math.random() * 3;

function simulate() {
  simulated += (Math.random() - 0.5) * 0.8;
  simulated = Math.min(32, Math.max(15, simulated));
  return {
    temperatura: Number(simulated.toFixed(1)),
    humedad: Number((55 + (Math.random() - 0.5) * 10).toFixed(1)),
    timestamp: new Date().toISOString(),
    simulado: true,
  };
}

function render(data) {
  els.temp.textContent = data.temperatura.toFixed(1);
  els.hum.textContent = data.humedad.toFixed(1);
  els.time.textContent = new Date(data.timestamp).toLocaleTimeString("es-ES");

  const t = data.temperatura;
  els.hint.textContent =
    t < 18 ? "Ambiente frío" : t < 26 ? "Temperatura agradable" : "Ambiente cálido";

  els.status.textContent = data.simulado ? "● Demo local" : "● En línea";
  els.status.className = "status " + (data.simulado ? "status--off" : "status--ok");
  els.mode.textContent = data.simulado ? "modo demo" : "API conectada";

  history.push(t);
  if (history.length > MAX_POINTS) history.shift();
  drawChart();
}

function drawChart() {
  const canvas = els.chart;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  if (history.length < 2) return;

  const min = Math.min(...history) - 1;
  const max = Math.max(...history) + 1;
  const pad = 16;
  const stepX = (w - pad * 2) / (MAX_POINTS - 1);

  // Rejilla
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad + ((h - pad * 2) / 4) * i;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(w - pad, y);
    ctx.stroke();
  }

  const points = history.map((v, i) => ({
    x: pad + i * stepX,
    y: h - pad - ((v - min) / (max - min)) * (h - pad * 2),
  }));

  // Área
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, "rgba(56,189,248,0.35)");
  grad.addColorStop(1, "rgba(56,189,248,0)");
  ctx.beginPath();
  ctx.moveTo(points[0].x, h - pad);
  points.forEach((p) => ctx.lineTo(p.x, p.y));
  ctx.lineTo(points[points.length - 1].x, h - pad);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Línea
  ctx.beginPath();
  points.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.stroke();

  // Último punto
  const last = points[points.length - 1];
  ctx.beginPath();
  ctx.arc(last.x, last.y, 4, 0, Math.PI * 2);
  ctx.fillStyle = "#22d3ee";
  ctx.fill();
}

async function update() {
  try {
    const res = await fetch(API, { cache: "no-store" });
    if (!res.ok) throw new Error("API no disponible");
    render(await res.json());
  } catch {
    render(simulate());
  }
}

els.refresh.addEventListener("click", update);
update();
setInterval(update, 3000);
