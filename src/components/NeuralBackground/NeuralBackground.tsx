"use client";

import { useEffect, useRef } from "react";
import { subscribeToSettings } from "@/lib/theme";
import styles from "./NeuralBackground.module.scss";

type Node = { x: number; y: number; vx: number; vy: number; r: number; second: boolean };
type Pulse = { from: Node; to: Node; t: number };

const LINK_DISTANCE = 150;
const POINTER_DISTANCE = 210;
const AREA_PER_NODE = 12000; // px² of background per node
const MAX_NODES = 110;
const MAX_PULSES = 10;

// Decorative neural network behind every page: drifting nodes, with signals
// travelling along the links. Nodes near the mouse link to it and lean towards it.
export default function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let color = "";
    let color2 = "";
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let last = 0;

    const readColor = () => {
      const root = getComputedStyle(document.documentElement);
      color = root.getPropertyValue("--accent").trim();
      color2 = root.getPropertyValue("--accent-2").trim();
    };

    const dot = (x: number, y: number, r: number, alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;

      nodes.forEach((a, i) => {
        for (const b of nodes.slice(i + 1)) {
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > LINK_DISTANCE) continue;
          ctx.globalAlpha = 0.3 * (1 - distance / LINK_DISTANCE);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      });
      if (pointer) {
        for (const n of nodes) {
          const distance = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (distance > POINTER_DISTANCE) continue;
          ctx.globalAlpha = 0.6 * (1 - distance / POINTER_DISTANCE);
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = n.second ? color2 : color;
        dot(n.x, n.y, n.r, 0.6);
      }
      ctx.fillStyle = color2;
      for (const p of pulses) {
        const x = p.from.x + (p.to.x - p.from.x) * p.t;
        const y = p.from.y + (p.to.y - p.from.y) * p.t;
        const fade = Math.sin(Math.PI * p.t);
        dot(x, y, 7, 0.18 * fade);
        dot(x, y, 2.5, fade);
      }
    };

    const addPulse = () => {
      const from = nodes[Math.floor(Math.random() * nodes.length)];
      const near = nodes.filter(
        (n) => n !== from && Math.hypot(n.x - from.x, n.y - from.y) < LINK_DISTANCE * 0.8,
      );
      if (near.length) pulses.push({ from, to: near[Math.floor(Math.random() * near.length)], t: 0 });
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      for (const n of nodes) {
        if (pointer) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const distance = Math.hypot(dx, dy);
          if (distance < POINTER_DISTANCE && distance > 60) {
            n.x += (dx / distance) * 14 * dt;
            n.y += (dy / distance) * 14 * dt;
          }
        }
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0 || n.x > width) n.vx = Math.abs(n.vx) * (n.x < 0 ? 1 : -1);
        if (n.y < 0 || n.y > height) n.vy = Math.abs(n.vy) * (n.y < 0 ? 1 : -1);
      }
      for (const p of pulses) p.t += dt / 1.4;
      pulses = pulses.filter((p) => p.t < 1);
      if (nodes.length && pulses.length < MAX_PULSES && Math.random() < dt * 6) addPulse();
      draw();
      frame = requestAnimationFrame(tick);
    };

    // Still if the visitor prefers less motion or has switched the animation off.
    const update = () => {
      cancelAnimationFrame(frame);
      if (!reducedMotion.matches && document.documentElement.dataset.motion !== "off") {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else {
        pulses = [];
        pointer = null;
        draw();
      }
    };

    // Strongest behind the hero, fainter behind the text further down.
    const fade = () => {
      canvas.style.opacity = String(1 - 0.6 * Math.min(1, scrollY / innerHeight));
    };
    const movePointer = (e: PointerEvent) => {
      if (e.pointerType === "mouse") pointer = { x: e.clientX, y: e.clientY };
    };
    const clearPointer = () => {
      pointer = null;
    };

    const resize = () => {
      const oldWidth = width;
      const oldHeight = height;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      // Keep existing nodes in proportion, then add or remove to suit the new size.
      for (const n of nodes) {
        n.x *= width / (oldWidth || 1);
        n.y *= height / (oldHeight || 1);
      }
      const count = Math.min(MAX_NODES, Math.round((width * height) / AREA_PER_NODE));
      nodes = nodes.slice(0, count);
      while (nodes.length < count) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 26,
          vy: (Math.random() - 0.5) * 26,
          r: 1.5 + Math.random() * 2,
          second: Math.random() < 0.4,
        });
      }
      pulses = [];
      draw();
    };

    readColor();
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const unsubscribe = subscribeToSettings(() => {
      readColor();
      update();
    });
    reducedMotion.addEventListener("change", update);
    addEventListener("scroll", fade, { passive: true });
    addEventListener("pointermove", movePointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", clearPointer);
    fade();
    update();

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      unsubscribe();
      reducedMotion.removeEventListener("change", update);
      removeEventListener("scroll", fade);
      removeEventListener("pointermove", movePointer);
      document.documentElement.removeEventListener("pointerleave", clearPointer);
    };
  }, []);

  return (
    <div className={styles.background} aria-hidden="true">
      <div className={styles.glow} />
      <div className={styles.glow} />
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
