// A shallow ripple travels across the surface, while the current carries pink ink.
const canvas = document.createElement("canvas");
canvas.id = "flow";
canvas.setAttribute("aria-hidden", "true");
document.body.prepend(canvas);
const ctx = canvas.getContext("2d");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const lifetime = 2500;
let fluid, frame, lastTime, lastMove, pointer;
const moves = [];

function reset() {
  cancelAnimationFrame(frame);
  fluid = frame = pointer = null;
  moves.length = 0;
  canvas.width = canvas.height = 1;
}

function createFluid() {
  // Bound the simulation cost independently of screen size and pixel density.
  const scale = Math.min(0.42, Math.sqrt(105000 / (innerWidth * innerHeight)));
  const width = (canvas.width = Math.max(4, Math.ceil(innerWidth * scale)));
  const height = (canvas.height = Math.max(4, Math.ceil(innerHeight * scale)));
  const image = ctx.createImageData(width, height);
  const field = () => new Float32Array(width * height);
  let vx = field(),
    vy = field(),
    ink = field();
  let nextX = field(),
    nextY = field(),
    nextInk = field();
  let wave = field(),
    priorWave = field();
  const pressure = field(),
    divergence = field();

  // Spread each stroke over the segment between input samples, including fast swipes.
  function splash(a, b) {
    const dx = b.x - a.x,
      dy = b.y - a.y;
    const distance = Math.hypot(dx, dy);
    const count = Math.max(1, Math.ceil(distance / (scale * 10)));
    const speed = distance / count;
    const thrust = (0.65 * speed) / (distance || 1);
    const r = Math.max(3, scale * 46);
    const strength = distance ? speed / (scale * 10) : 0.7;
    for (let n = 1; n <= count; n++) {
      const cx = a.x + (dx * n) / count;
      const cy = a.y + (dy * n) / count;
      const right = Math.min(width - 2, cx + r);
      const bottom = Math.min(height - 2, cy + r);
      for (let y = Math.max(1, Math.floor(cy - r)); y <= bottom; y++) {
        for (let x = Math.max(1, Math.floor(cx - r)); x <= right; x++) {
          const d = ((x - cx) ** 2 + (y - cy) ** 2) / (r * r);
          if (d >= 1) continue;
          const i = y * width + x;
          const weight = (1 - d) ** 4;
          vx[i] += dx * thrust * weight;
          vy[i] += dy * thrust * weight;
          ink[i] = Math.min(1.6, ink[i] + 0.55 * strength * weight * weight);
          priorWave[i] -= 0.08 * strength * weight ** 5;
        }
      }
    }
  }

  // Solve for pressure to spread the wake sideways and roll it into small eddies.
  function project() {
    for (let y = 1; y < height - 1; y++) {
      for (let i = y * width + 1; i < (y + 1) * width - 1; i++) {
        divergence[i] =
          (vx[i + 1] - vx[i - 1] + vy[i + width] - vy[i - width]) * 0.5;
        pressure[i] *= 0.75;
      }
    }
    // Alternate checkerboard cells so every update reads the previous half-step.
    for (let pass = 0; pass < 8; pass++) {
      for (let y = 1; y < height - 1; y++) {
        const start = y * width;
        for (
          let i = start + 1 + ((pass + y) & 1);
          i < start + width - 1;
          i += 2
        ) {
          pressure[i] =
            (pressure[i - 1] +
              pressure[i + 1] +
              pressure[i - width] +
              pressure[i + width] -
              divergence[i]) *
            0.25;
        }
      }
    }
    for (let y = 1; y < height - 1; y++) {
      for (let i = y * width + 1; i < (y + 1) * width - 1; i++) {
        vx[i] -= (pressure[i + 1] - pressure[i - 1]) * 0.5;
        vy[i] -= (pressure[i + width] - pressure[i - width]) * 0.5;
      }
    }
  }

  function sample(field, i, u, v) {
    const a = field[i] + u * (field[i + 1] - field[i]);
    const b = field[i + width] + u * (field[i + width + 1] - field[i + width]);
    return a + v * (b - a);
  }

  function step(dt, fade) {
    project();
    const drift = 0.966 ** dt,
      decay = 0.978 ** dt;
    const pixels = image.data;
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const i = y * width + x;
        // Trace backwards through the current to transport velocity and pigment.
        const sx = Math.min(width - 1.01, Math.max(0, x - vx[i] * dt));
        const sy = Math.min(height - 1.01, Math.max(0, y - vy[i] * dt));
        const j = Math.floor(sy) * width + Math.floor(sx);
        const u = sx - Math.floor(sx),
          v = sy - Math.floor(sy);
        nextX[i] = drift * sample(vx, j, u, v);
        nextY[i] = drift * sample(vy, j, u, v);
        nextInk[i] = decay * sample(ink, j, u, v);

        const laplacian =
          wave[i - 1] +
          wave[i + 1] +
          wave[i - width] +
          wave[i + width] -
          4 * wave[i];
        priorWave[i] =
          wave[i] + 0.94 * (wave[i] - priorWave[i]) + 0.39 * laplacian;
        // Light catches the ridges in white and shades the troughs in rose.
        const slope =
          wave[i - 1] - wave[i + 1] + wave[i - width] - wave[i + width];
        const fold = ink[i - 1] - ink[i + 1] + ink[i - width] - ink[i + width];
        const shine = Math.min(1, Math.max(0, slope * 3 + fold * 2.2));
        const alpha = Math.min(
          0.56,
          ink[i] * 0.29 + Math.abs(slope) * 1.25 + Math.abs(fold) * 0.55,
        );
        pixels[4 * i] = 246 + shine * 9;
        pixels[4 * i + 1] = 63 + shine * 192;
        pixels[4 * i + 2] = 136 + shine * 119;
        pixels[4 * i + 3] = 255 * fade * alpha;
      }
    }
    [vx, nextX] = [nextX, vx];
    [vy, nextY] = [nextY, vy];
    [ink, nextInk] = [nextInk, ink];
    [wave, priorWave] = [priorWave, wave];
    ctx.putImageData(image, 0, 0);
  }

  return { step, splash, scale };
}
function draw(now) {
  const age = now - lastMove;
  if (age >= lifetime) return reset();
  frame = requestAnimationFrame(draw);
  const elapsed = now - lastTime;
  if (elapsed < 14) return;
  lastTime = now;
  for (const point of moves) {
    fluid.splash(pointer || point, point);
    pointer = point;
  }
  moves.length = 0;
  fluid.step(Math.min(2, elapsed / 16.67), Math.min(1, (lifetime - age) / 850));
}

function move(event) {
  if (!ctx || !event.isPrimary || reduced.matches || document.hidden) return;
  const now = performance.now();
  if (!fluid) {
    fluid = createFluid();
    lastTime = now - 17;
    frame = requestAnimationFrame(draw);
  }
  if (now - lastMove > 280) pointer = null;
  lastMove = now;
  moves.push({
    x: event.clientX * fluid.scale,
    y: event.clientY * fluid.scale,
  });
}

addEventListener("pointermove", move, { passive: true });
document.documentElement.addEventListener("pointerleave", () => {
  pointer = null;
});
addEventListener("resize", reset);
addEventListener("blur", reset);
document.addEventListener("visibilitychange", reset);
reduced.addEventListener("change", reset);
reset();
