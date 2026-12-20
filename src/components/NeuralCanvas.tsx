'use client';

import { useEffect, useRef } from 'react';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
}

export default function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = 380;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Deterministic initial node positions arranged in an organic neural cluster
    const count = 34;
    const nodes: NodePoint[] = Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.45;
      const ring = 42 + ((i * 37) % 128);
      return {
        x: size / 2 + Math.cos(angle) * ring,
        y: size / 2 + Math.sin(angle) * ring,
        vx: Math.cos(angle + 1.3) * 0.22,
        vy: Math.sin(angle + 0.7) * 0.22,
        r: i % 5 === 0 ? 3.4 : 2.1,
        phase: i * 0.65,
      };
    });

    const pointer = { x: -999, y: -999 };
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * size;
      pointer.y = ((e.clientY - rect.top) / rect.height) * size;
    };
    const onLeave = () => {
      pointer.x = -999;
      pointer.y = -999;
    };
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      tick += 0.018;
      ctx.clearRect(0, 0, size, size);

      // Subtle concentric reference rings
      ctx.strokeStyle = 'rgba(134, 147, 166, 0.1)';
      ctx.lineWidth = 1;
      for (const rad of [68, 122, 174]) {
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, rad, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Gentle EEG-inspired baseline wave across center
      ctx.beginPath();
      for (let x = 24; x <= size - 24; x += 3) {
        const norm = (x - size / 2) / 140;
        const env = Math.exp(-norm * norm * 2.2);
        const y =
          size / 2 +
          Math.sin(x * 0.07 - tick * 2.1) * 14 * env +
          Math.sin(x * 0.16 + tick * 1.3) * 6 * env;
        if (x === 24) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(245, 176, 65, 0.28)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Update & draw edges
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!prefersReduced) {
          a.x += a.vx;
          a.y += a.vy;
          const dxC = a.x - size / 2;
          const dyC = a.y - size / 2;
          const distC = Math.hypot(dxC, dyC);
          if (distC > 168) {
            a.vx -= (dxC / distC) * 0.03;
            a.vy -= (dyC / distC) * 0.03;
          }
          const dxP = a.x - pointer.x;
          const dyP = a.y - pointer.y;
          const distP = Math.hypot(dxP, dyP);
          if (distP > 1 && distP < 75) {
            a.x += (dxP / distP) * 0.6;
            a.y += (dyP / distP) * 0.6;
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 86) {
            const alpha = (1 - d / 86) * 0.34;
            const isHot = i % 5 === 0 || j % 5 === 0;
            ctx.strokeStyle = isHot
              ? `rgba(245, 176, 65, ${alpha.toFixed(3)})`
              : `rgba(148, 163, 184, ${(alpha * 0.75).toFixed(3)})`;
            ctx.lineWidth = isHot ? 1.1 : 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pulse = prefersReduced ? 0.85 : 0.65 + 0.35 * Math.sin(tick * 2 + n.phase);
        const isPrimary = i % 5 === 0;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = isPrimary
          ? `rgba(245, 176, 65, ${pulse.toFixed(3)})`
          : `rgba(203, 213, 225, ${(pulse * 0.65).toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="neural-stage" aria-hidden="true">
      <canvas ref={canvasRef} className="neural-canvas" />
    </div>
  );
}
