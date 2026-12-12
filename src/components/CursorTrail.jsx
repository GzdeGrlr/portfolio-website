import { useEffect, useRef } from "react";

export default function CursorTrail() {
  const trail = useRef(null);
  useEffect(() => {
    const svg = trail.current;
    const paths = svg.querySelectorAll("path");
    const particles = svg.querySelectorAll("circle");
    const motion = matchMedia("(prefers-reduced-motion: no-preference) and (any-pointer: fine)");
    const points = Array.from({ length: 25 }, () => ({ x: 0, y: 0 }));
    let frame, last = 0, lastMove = 0, click = null;

    function hide() {
      cancelAnimationFrame(frame);
      frame = null;
      click = null;
      particles.forEach((dot) => dot.setAttribute("r", 0));
      svg.style.opacity = 0;
    }

    function draw(now) {
      const dt = Math.max(1, Math.min(40, now - last));
      last = now;
      const follow = 1 - Math.exp(-dt / 13);
      let length = 0;
      // Limit the spacing so a fast swipe never paints across the whole screen.
      for (let i = 1; i < points.length; i++) {
        const p = points[i], prev = points[i - 1];
        const dx = p.x - prev.x, dy = p.y - prev.y;
        const k = Math.min(1 - follow, 11 / (Math.hypot(dx, dy) || 1));
        p.x = prev.x + dx * k;
        p.y = prev.y + dy * k;
        length += Math.hypot(dx * k, dy * k);
      }
      const opacity = Math.min(1, length / 58);
      paths.forEach((path, n) => {
        let d = "M" + points[0].x + " " + points[0].y;
        for (let i = 1; i < points.length; i++) {
          const p = points[i], prev = points[i - 1];
          const dx = prev.x - p.x, dy = prev.y - p.y;
          const offset = Math.sin(i * .34 + n * 2.1 - now * .006)
            * Math.sin(i * Math.PI / points.length) * 10 / (Math.hypot(dx, dy) + 1);
          d += " L" + (p.x - dy * offset) + " " + (p.y + dx * offset);
        }
        path.setAttribute("d", d);
        path.style.opacity = opacity * .82;
      });

      if (click) {
        const t = Math.max(0, Math.min(1, (now - click.time) / 460));
        particles.forEach((dot, i) => {
          const angle = i * 2.4;
          const radius = 7 + (1 - (1 - t) ** 3) * (26 + i * 2);
          dot.setAttribute("cx", click.x + radius * Math.cos(angle));
          dot.setAttribute("cy", click.y + radius * Math.sin(angle));
          dot.setAttribute("r", (1 - t) * (1.6 + i % 3 * .6));
        });
        if (t >= 1) click = null;
      }
      if (length < .8 && !click && now - lastMove > 80) hide();
      else frame = requestAnimationFrame(draw);
    }

    function move(e) {
      if (!motion.matches || e.pointerType === "touch") return;
      lastMove = performance.now();
      if (!frame) {
        points.forEach((p) => { p.x = e.clientX; p.y = e.clientY; });
        last = lastMove;
        svg.style.opacity = 1;
        frame = requestAnimationFrame(draw);
      }
      points[0].x = e.clientX;
      points[0].y = e.clientY;
      if (e.type === "pointerdown") click = { x: e.clientX, y: e.clientY, time: performance.now() };
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", move);
    window.addEventListener("blur", hide);
    document.addEventListener("pointerleave", hide);
    motion.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("blur", hide);
      document.removeEventListener("pointerleave", hide);
      motion.removeEventListener("change", hide);
    };
  }, []);

  return (
    <svg className="cursor-trail" ref={trail} aria-hidden="true" fill="none" strokeLinecap="round">
      <path stroke="#ff5c00" strokeWidth="2.2" />
      <path stroke="#ffae00" strokeWidth="1.6" />
      <path stroke="#ff7935" strokeWidth="1" />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} fill={i % 2 ? "#ff7800" : "#ffae00"} />)}
    </svg>
  );
}
