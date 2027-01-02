const canvas = document.querySelector("#sky");
const ctx = canvas.getContext("2d");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let stars = [],
  w,
  h,
  last = 0,
  frame;
function size() {
  const d = Math.min(devicePixelRatio || 1, 2);
  w = innerWidth;
  h = innerHeight;
  canvas.width = w * d;
  canvas.height = h * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  stars = Array.from(
    { length: Math.min(100, Math.ceil((w * h) / 17600)) },
    () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.7 + Math.random() * 2.35,
      phase: Math.random() * 6.28,
      color: ["#8e70ff", "#4193ff", "#c8caff", "#8358ff"][
        Math.floor(Math.random() * 4)
      ],
    }),
  );
  draw(0);
}
function draw(time) {
  cancelAnimationFrame(frame);
  if (!motion.matches && !document.hidden) frame = requestAnimationFrame(draw);
  if (time && time - last < 32) return;
  last = time;
  ctx.clearRect(0, 0, w, h);
  let t = time * 0.00022;
  for (const [i, p] of stars.entries()) {
    p.left = p.x + Math.cos(t + p.phase) * 18;
    p.top = p.y + Math.sin(t + p.phase) * 12;
    for (let j = 0; j < i; j++) {
      const q = stars[j],
        d = Math.hypot(p.left - q.left, p.top - q.top);
      if (d > 142) continue;
      ctx.strokeStyle = "rgba(130,126,234," + 0.26 * (1 - d / 142) + ")";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(p.left, p.top);
      ctx.lineTo(q.left, q.top);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.48 + 0.26 * Math.sin(t * 3 + p.phase);
    ctx.shadowBlur = 5 * p.r;
    ctx.shadowColor = ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.left, p.top, p.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }
}
addEventListener("resize", size);
document.addEventListener("visibilitychange", () => draw(0));
motion.addEventListener("change", () => draw(0));
size();
