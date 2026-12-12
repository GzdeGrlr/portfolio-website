// Each strand follows the surface of a twisting elliptical tube. Project from
// 3D so that the near and far edges move differently as the viewer moves.
const tau = 2 * Math.PI;
const samples = Array.from({ length: 192 }, (_, i) => {
  const a = tau * i / 192;
  return { a, x: Math.cos(a), y: Math.sin(a) };
});

function lighting(ctx, angle) {
  const light = ctx.createConicGradient(angle, 0, 0);
  const colors = ["#ff7210", "#ffb522", "#ffeb96", "#ff7a08", "#ed4100",
    "#a72b04", "#fa5800", "#ffb400", "#fff0aa", "#ff8a00", "#ed4200", "#ff7210"];
  colors.forEach((color, i) => light.addColorStop(i / (colors.length - 1), color));
  return light;
}

export function renderOrbit(ctx, time, pointer, pulse) {
  ctx.clearRect(-280, -280, 560, 560);
  const tilt = .09 + pointer.y * .22;
  const pan = -.07 + pointer.x * .22;
  const sinTilt = Math.sin(tilt), cosTilt = Math.cos(tilt);
  const sinPan = Math.sin(pan), cosPan = Math.cos(pan);
  const light = time * .65 + pointer.x * 1.3 - pointer.y * .8;
  const sheen = lighting(ctx, light);
  const glow = ctx.createRadialGradient(pointer.x * 70, pointer.y * 70, 60, 0, 0, 212);
  glow.addColorStop(0, "#ff690047");
  glow.addColorStop(.69, "#ff8b0026");
  glow.addColorStop(1, "#ff7b0000");
  ctx.fillStyle = glow;
  ctx.fillRect(-280, -280, 560, 560);

  const sections = samples.map(({ a, x, y }) => {
    const twist = 3 * a - time * .9 + .42 * Math.cos(2 * a + time);
    const bend = pointer.x * x + pointer.y * y;
    const radius = 174 + 6 * Math.cos(3 * a + time) + 3 * Math.sin(5 * a - time) + bend * 6;
    const depth = 16 * Math.cos(a * 2 - time) + 9 * Math.sin(3 * a + time);
    const width = 21 + 4 * Math.cos(a * 2 + time) + pulse * 8 * Math.sin(6 * a - pulse * 10);
    return { x, y, radius, depth, width, u: Math.cos(twist), v: Math.sin(twist) };
  });

  for (let i = 0; i < 40; i++) {
    const strand = i / 40 * tau + time * .36;
    const c = Math.cos(strand), s = Math.sin(strand);
    ctx.beginPath();
    for (const section of sections) {
      const { radius, width, depth, u, v } = section;
      const r = radius + c * width * u - 8 * s * v;
      const z = depth + c * width * v + 8 * s * u;
      const x = r * section.x, y = r * section.y;
      const z1 = z * cosPan - x * sinPan;
      const scale = 1350 / (1350 - z1 * cosTilt - y * sinTilt);
      ctx.lineTo((x * cosPan + z * sinPan) * scale, (y * cosTilt - z1 * sinTilt) * scale);
    }
    ctx.closePath();
    ctx.lineWidth = .65 + .32 * (s + 1);
    ctx.strokeStyle = i % 13 === 0 ? "#fff4c9" : sheen;
    ctx.globalAlpha = .64 + .31 * s;
    ctx.stroke();
  }

  // Small drifting sparks surround the more densely woven core.
  for (let i = 0; i < 170; i++) {
    const angle = i * 2.4 + time * (.24 + .05 * (i % 6));
    const radius = 189 + 12 * Math.sin(3 * angle + time) + 10 * Math.sin(i * 87) + pulse * 5;
    const x = radius * Math.cos(angle), y = radius * Math.sin(angle);
    const intensity = .5 + .5 * Math.cos(i + 3 * time);
    const size = i % 19 ? .45 + intensity : 1.2 + intensity * 1.5;
    ctx.globalAlpha = .18 + .72 * intensity;
    ctx.fillStyle = i % 3 ? "#ff7100" : "#ffb21a";
    ctx.beginPath();
    ctx.arc(x + pointer.x * 5, y + pointer.y * 5, size, 0, tau);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
