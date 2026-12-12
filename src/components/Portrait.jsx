import { useEffect, useRef } from "react";
import { site } from "../data/content";
import { renderOrbit } from "../lib/orbit";

export default function Portrait({ children }) {
  const canvas = useRef(null);
  useEffect(() => {
    const element = canvas.current;
    const ctx = element.getContext("2d");
    if (!ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let frame, visible = false, last = 0, time = 0, pulse = 0;
    const resize = () => {
      const size = Math.round(element.clientWidth * Math.min(devicePixelRatio, 2));
      element.width = element.height = size;
      ctx.setTransform(size / 560, 0, 0, size / 560, size / 2, size / 2);
      renderOrbit(ctx, time, pointer, 0);
    };
    const follow = (event) => {
      if (!visible || motion.matches) return;
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      const distance = Math.hypot(x, y);
      const strength = Math.min(1, rect.width / (distance + 1));
      target.x = x / Math.max(distance, rect.width * .45) * strength;
      target.y = y / Math.max(distance, rect.height * .45) * strength;
      if (event.type === "pointerdown" && distance < rect.width * .65) pulse = 1;
    };
    const reset = () => { target.x = target.y = 0; };
    const animate = (now) => {
      frame = requestAnimationFrame(animate);
      if (now - last < 30) return;
      const dt = Math.min(60, now - last);
      last = now;
      time += dt * .0005;
      const blend = 1 - Math.exp(-dt / 130);
      pointer.x += (target.x - pointer.x) * blend;
      pointer.y += (target.y - pointer.y) * blend;
      pulse *= Math.exp(-dt / 420);
      renderOrbit(ctx, time, pointer, pulse);
      element.parentElement.style.setProperty("--shift", pointer.x * -8 + "px " + pointer.y * -8 + "px");
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (visible && !motion.matches) frame = requestAnimationFrame(animate);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const sizeObserver = new ResizeObserver(resize);
    resize();
    sizeObserver.observe(element);
    observer.observe(element);
    motion.addEventListener("change", update);
    window.addEventListener("pointermove", follow);
    window.addEventListener("pointerdown", follow);
    document.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      observer.disconnect();
      motion.removeEventListener("change", update);
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerdown", follow);
      document.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div className="portrait">
      <canvas ref={canvas} aria-hidden="true" />
      <img src={site.photo} alt={site.name} width="860" height="847" draggable="false" />
      {children}
    </div>
  );
}
