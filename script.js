const canvas = document.querySelector(".orbit-map");
const context = canvas.getContext("2d");

function drawOrbit() {
  const { width, height } = canvas.getBoundingClientRect();
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  context.translate(width / 2, height / 2);

  const radius = Math.min(width, height) * 0.43;
  const fullTurn = Math.PI * 2;

  context.lineWidth = 1;
  for (const scale of [0.42, 0.57, 0.72, 0.88, 1]) {
    context.strokeStyle = scale === 0.72 ? "#c8f59575" : "#a6d28545";
    context.setLineDash(scale === 0.88 ? [2, 5] : []);
    context.beginPath();
    context.arc(0, 0, radius * scale, 0, fullTurn);
    context.stroke();
  }

  context.setLineDash([]);
  for (let tick = 0; tick < 96; tick += 1) {
    const angle = (tick / 96) * fullTurn;
    const inner = radius * (tick % 8 === 0 ? 0.95 : 0.98);
    context.strokeStyle = tick % 8 === 0 ? "#c8f595a5" : "#a6d28545";
    context.beginPath();
    context.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
    context.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
    context.stroke();
  }

  context.strokeStyle = "#c8f5952d";
  context.setLineDash([3, 6]);
  context.beginPath();
  context.moveTo(-radius * 1.1, 0);
  context.lineTo(radius * 1.1, 0);
  context.moveTo(0, -radius * 1.1);
  context.lineTo(0, radius * 1.1);
  context.stroke();
  context.setLineDash([]);

  for (const angle of [-0.68, 2.46]) {
    const x = Math.cos(angle) * radius * 0.72;
    const y = Math.sin(angle) * radius * 0.72;
    context.strokeStyle = "#d0ff7190";
    context.strokeRect(x - 5, y - 5, 10, 10);
    context.fillStyle = "#d0ff71";
    context.fillRect(x - 1.5, y - 1.5, 3, 3);
  }
}

if (context) {
  drawOrbit();
  new ResizeObserver(drawOrbit).observe(canvas);
}
