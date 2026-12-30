import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/**
 * Hero centrepiece: a breathing particle sphere with an orbiting ring,
 * projected in 3D onto a 2D canvas. It reacts to the pointer, pauses when
 * off-screen, and draws a single still frame for reduced motion.
 *
 * Canvas cannot read CSS tokens, so the brand colours are repeated here:
 * royal purple #7C3AED (far) to light lavender #E9D5FF (near).
 */
const FAR: [number, number, number] = [124, 58, 237];
const NEAR: [number, number, number] = [233, 213, 255];
const BUCKETS = 10;
const TAU = Math.PI * 2;
const CAMERA = 3.4;

const bucketColors = Array.from({ length: BUCKETS }, (_, index) => {
  const t = index / (BUCKETS - 1);
  const channel = (i: 0 | 1 | 2) => Math.round(FAR[i] + (NEAR[i] - FAR[i]) * t);
  const alpha = 0.16 + 0.74 * t * t;
  return `rgba(${channel(0)}, ${channel(1)}, ${channel(2)}, ${alpha.toFixed(3)})`;
});

export function HeroOrb({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compact = window.innerWidth < 768;
    const sphereCount = compact ? 900 : 1800;
    const ringCount = compact ? 320 : 640;
    const dustCount = compact ? 60 : 140;
    const total = sphereCount + ringCount + dustCount;

    // x, y, z per particle, plus a size multiplier.
    const points = new Float32Array(total * 3);
    const sizes = new Float32Array(total);
    const golden = Math.PI * (1 + Math.sqrt(5));
    for (let i = 0; i < sphereCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / sphereCount);
      const theta = golden * i;
      points[i * 3] = Math.sin(phi) * Math.cos(theta);
      points[i * 3 + 1] = Math.cos(phi);
      points[i * 3 + 2] = Math.sin(phi) * Math.sin(theta);
      sizes[i] = 0.7 + Math.random() * 0.7;
    }
    for (let i = 0; i < ringCount; i++) {
      const index = sphereCount + i;
      const angle = Math.random() * TAU;
      const radius = 1.5 + Math.pow(Math.random(), 1.6) * 0.75;
      points[index * 3] = Math.cos(angle) * radius;
      points[index * 3 + 1] = (Math.random() - 0.5) * 0.07;
      points[index * 3 + 2] = Math.sin(angle) * radius;
      sizes[index] = 0.4 + Math.random() * 0.8;
    }
    for (let i = 0; i < dustCount; i++) {
      const index = sphereCount + ringCount + i;
      points[index * 3] = (Math.random() - 0.5) * 7;
      points[index * 3 + 1] = (Math.random() - 0.5) * 4.5;
      points[index * 3 + 2] = (Math.random() - 0.5) * 3;
      sizes[index] = 0.4 + Math.random() * 0.9;
    }

    const buckets: number[][] = Array.from({ length: BUCKETS }, () => []);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let visible = true;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
    };

    const draw = (time: number) => {
      const t = time / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      const narrow = width < 768;
      const cx = width * (narrow ? 0.5 : 0.69) + pointer.x * 14;
      const cy = height * (narrow ? 0.33 : 0.43) + pointer.y * 10;
      const scale = Math.min(width, height) * (narrow ? 0.29 : 0.25);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 2.1);
      glow.addColorStop(0, "rgba(124, 58, 237, 0.42)");
      glow.addColorStop(0.45, "rgba(124, 58, 237, 0.14)");
      glow.addColorStop(1, "rgba(124, 58, 237, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const spin = t * 0.16 + pointer.x * 0.9;
      const tilt = 0.32 + pointer.y * 0.55;
      const cosY = Math.cos(spin);
      const sinY = Math.sin(spin);
      const cosX = Math.cos(tilt);
      const sinX = Math.sin(tilt);
      const ringSpin = t * 0.22;
      const cosR = Math.cos(ringSpin);
      const sinR = Math.sin(ringSpin);
      // Fixed tilt of the ring plane.
      const cosT = Math.cos(1.12);
      const sinT = Math.sin(1.12);

      for (const bucket of buckets) bucket.length = 0;

      for (let i = 0; i < total; i++) {
        let x = points[i * 3] ?? 0;
        let y = points[i * 3 + 1] ?? 0;
        let z = points[i * 3 + 2] ?? 0;

        if (i < sphereCount) {
          const wave =
            1 +
            0.17 * Math.sin(3.1 * x + t * 0.9) * Math.cos(2.6 * y + t * 0.7) +
            0.08 * Math.sin(5.2 * z + t * 1.3);
          x *= wave;
          y *= wave;
          z *= wave;
        } else if (i < sphereCount + ringCount) {
          const rx = x * cosR - z * sinR;
          const rz = x * sinR + z * cosR;
          x = rx;
          const ry = y * cosT - rz * sinT;
          z = y * sinT + rz * cosT;
          y = ry;
        } else {
          y += Math.sin(t * 0.3 + i) * 0.12;
        }

        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;

        const perspective = CAMERA / (CAMERA - z2);
        const depth = Math.min(1, Math.max(0, (z2 + 1.6) / 3.2));
        const bucket = buckets[Math.min(BUCKETS - 1, Math.floor(depth * BUCKETS))];
        if (!bucket) continue;
        bucket.push(
          cx + x1 * scale * perspective,
          cy + y2 * scale * perspective,
          (sizes[i] ?? 1) * (0.5 + depth * 1.15) * perspective,
        );
      }

      ctx.globalCompositeOperation = "lighter";
      for (let b = 0; b < BUCKETS; b++) {
        const bucket = buckets[b];
        const color = bucketColors[b];
        if (!bucket || !color || bucket.length === 0) continue;
        ctx.fillStyle = color;
        ctx.beginPath();
        for (let k = 0; k < bucket.length; k += 3) {
          const px = bucket[k] ?? 0;
          const py = bucket[k + 1] ?? 0;
          const radius = bucket[k + 2] ?? 1;
          ctx.moveTo(px + radius, py);
          ctx.arc(px, py, radius, 0, TAU);
        }
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (time: number) => {
      draw(time);
      frame = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (!frame && !reduced && visible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const onPointer = (event: PointerEvent) => {
      pointer.tx = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => {
      resize();
      if (reduced) draw(4000);
    };

    const observer = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      start();
    });
    const resizeObserver = new ResizeObserver(onResize);

    resize();
    draw(reduced ? 4000 : 0);
    start();
    observer.observe(canvas);
    resizeObserver.observe(canvas);
    document.addEventListener("visibilitychange", start);
    if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", start);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={cn("size-full", className)} />;
}
