'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type Mode = 'ambient' | 'playing' | 'gameover';

interface NodePoint {
  x: number;
  y: number;
  baseR: number;
  vx: number;
  vy: number;
  phase: number;
  layer: 0 | 1 | 2; // 0 = far dust, 1 = mid neural, 2 = foreground hub
  glow: number;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  color: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  gold: boolean;
}

interface TargetSignal {
  id: number;
  x: number;
  y: number;
  born: number;
  ttl: number; // ms
  gold: boolean; // bonus high-value signal
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  life: number;
  gold: boolean;
}

const GAME_DURATION_MS = 30_000;
const BEST_KEY = 'adi_synapse_best_v1';

export default function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [mode, setMode] = useState<Mode>('ambient');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [timeLeft, setTimeLeft] = useState(30);
  const [best, setBest] = useState(0);
  const [accuracy, setAccuracy] = useState(100);

  // Mutable simulation state kept in a ref so the 60fps loop never triggers React re-renders
  const simRef = useRef({
    mode: 'ambient' as Mode,
    score: 0,
    combo: 1,
    hits: 0,
    clicks: 0,
    best: 0,
    startTime: 0,
    lastSpawn: 0,
    nextTargetId: 1,
    targets: [] as TargetSignal[],
    ripples: [] as Ripple[],
    particles: [] as Particle[],
    floatTexts: [] as FloatingText[],
  });

  const startGame = useCallback(() => {
    const now = performance.now();
    const s = simRef.current;
    try {
      const saved = Number(window.localStorage.getItem(BEST_KEY) || '0');
      if (Number.isFinite(saved) && saved > s.best) {
        s.best = saved;
        setBest(saved);
      }
    } catch {
      // Ignore storage errors in private browsing
    }
    s.mode = 'playing';
    s.score = 0;
    s.combo = 1;
    s.hits = 0;
    s.clicks = 0;
    s.startTime = now;
    s.lastSpawn = 0;
    s.targets = [];
    s.floatTexts = [];
    s.ripples.push({
      x: 200,
      y: 200,
      r: 12,
      maxR: 185,
      alpha: 0.75,
      color: '245, 176, 65',
    });

    setScore(0);
    setCombo(1);
    setTimeLeft(30);
    setAccuracy(100);
    setMode('playing');
  }, []);

  const exitGame = useCallback(() => {
    const s = simRef.current;
    s.mode = 'ambient';
    s.targets = [];
    s.floatTexts = [];
    setMode('ambient');
    setMobileOpen(false);
  }, []);

  const launchMobileGame = useCallback(() => {
    setMobileOpen(true);
    startGame();
  }, [startGame]);

  // Escape exits game mode cleanly
  useEffect(() => {
    if (mode === 'ambient') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') exitGame();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, exitGame]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = 400;
    const center = size / 2;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // 3-layer floaty neural nodes (far dust, mid constellation, foreground amber hubs)
    const count = 44;
    const nodes: NodePoint[] = Array.from({ length: count }, (_, i) => {
      const layer: 0 | 1 | 2 = i % 7 === 0 ? 2 : i % 3 === 0 ? 0 : 1;
      const angle = (i / count) * Math.PI * 2 + layer * 0.55;
      const ring = layer === 0 ? 50 + ((i * 29) % 135) : 38 + ((i * 41) % 132);
      const speed = layer === 0 ? 0.12 : layer === 1 ? 0.22 : 0.28;
      return {
        x: center + Math.cos(angle) * ring,
        y: center + Math.sin(angle) * ring,
        baseR: layer === 2 ? 3.5 : layer === 1 ? 2.2 : 1.3,
        vx: Math.cos(angle + 1.4) * speed,
        vy: Math.sin(angle + 0.8) * speed,
        phase: i * 0.72,
        layer,
        glow: 0,
      };
    });

    const pointer = { x: -999, y: -999, smoothX: center, smoothY: center, active: false };

    const getCanvasCoords = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * size,
        y: ((e.clientY - rect.top) / rect.height) * size,
      };
    };

    const spawnBurst = (x: number, y: number, gold: boolean, amount = 12) => {
      const s = simRef.current;
      for (let i = 0; i < amount; i++) {
        const ang = (Math.PI * 2 * i) / amount + Math.random() * 0.4;
        const spd = 1.1 + Math.random() * 2.4;
        s.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1,
          maxLife: 1,
          size: gold ? 2.6 : 1.9,
          gold,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const pt = getCanvasCoords(e);
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -999;
      pointer.y = -999;
    };

    const onPointerDown = (e: PointerEvent) => {
      const pt = getCanvasCoords(e);
      const s = simRef.current;

      if (s.mode === 'playing') {
        s.clicks += 1;
        // Check hit against active targets (generous 28px hit radius for crisp feel)
        let hitIdx = -1;
        let bestDist = 30;
        for (let i = 0; i < s.targets.length; i++) {
          const t = s.targets[i];
          const d = Math.hypot(t.x - pt.x, t.y - pt.y);
          if (d < bestDist) {
            bestDist = d;
            hitIdx = i;
          }
        }

        if (hitIdx >= 0) {
          const t = s.targets[hitIdx];
          s.targets.splice(hitIdx, 1);
          s.hits += 1;
          const pts = (t.gold ? 3 : 1) * s.combo;
          s.score += pts;
          s.combo = Math.min(5, s.combo + 1);

          setScore(s.score);
          setCombo(s.combo);

          s.ripples.push({
            x: t.x,
            y: t.y,
            r: 6,
            maxR: t.gold ? 88 : 64,
            alpha: 0.9,
            color: t.gold ? '253, 224, 71' : '245, 176, 65',
          });
          spawnBurst(t.x, t.y, t.gold, t.gold ? 18 : 12);
          s.floatTexts.push({
            x: t.x,
            y: t.y - 10,
            text: `+${pts}`,
            life: 1,
            gold: t.gold,
          });

          // Energize nearby neural nodes
          for (const n of nodes) {
            if (Math.hypot(n.x - t.x, n.y - t.y) < 90) {
              n.glow = 1;
            }
          }
        } else {
          // Missed click resets combo and spawns subtle slate ripple
          s.combo = 1;
          setCombo(1);
          s.ripples.push({
            x: pt.x,
            y: pt.y,
            r: 4,
            maxR: 36,
            alpha: 0.45,
            color: '148, 163, 184',
          });
        }
        return;
      }

      // Ambient mode: tactile synaptic pulse ripple + node cascade
      if (s.mode === 'ambient') {
        s.ripples.push({
          x: pt.x,
          y: pt.y,
          r: 6,
          maxR: 120,
          alpha: 0.72,
          color: '245, 176, 65',
        });
        spawnBurst(pt.x, pt.y, false, 8);
        for (const n of nodes) {
          const dx = n.x - pt.x;
          const dy = n.y - pt.y;
          const d = Math.hypot(dx, dy);
          if (d > 1 && d < 120) {
            n.glow = Math.min(1, n.glow + (1 - d / 120));
            n.vx += (dx / d) * 0.45;
            n.vy += (dy / d) * 0.45;
          }
        }
      }
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('pointerdown', onPointerDown);

    let rafId = 0;
    let tick = 0;
    let lastShownSec = 30;

    const spawnTarget = (now: number) => {
      const s = simRef.current;
      const angle = Math.random() * Math.PI * 2;
      const radius = 34 + Math.random() * 124;
      const gold = Math.random() < 0.2;
      s.targets.push({
        id: s.nextTargetId++,
        x: center + Math.cos(angle) * radius,
        y: center + Math.sin(angle) * radius,
        born: now,
        ttl: gold ? 1950 : 2500,
        gold,
      });
    };

    const draw = (now: number) => {
      tick += 0.016;
      const s = simRef.current;

      // Smooth parallax offset toward pointer
      const targetPX = pointer.active ? pointer.x : center;
      const targetPY = pointer.active ? pointer.y : center;
      pointer.smoothX += (targetPX - pointer.smoothX) * 0.08;
      pointer.smoothY += (targetPY - pointer.smoothY) * 0.08;
      const parallaxX = ((pointer.smoothX - center) / center) * 10;
      const parallaxY = ((pointer.smoothY - center) / center) * 10;

      // Game loop timer & spawning
      if (s.mode === 'playing') {
        const elapsed = now - s.startTime;
        const remainingMs = Math.max(0, GAME_DURATION_MS - elapsed);
        const sec = Math.ceil(remainingMs / 1000);
        if (sec !== lastShownSec) {
          lastShownSec = sec;
          setTimeLeft(sec);
        }

        // Expire missed targets
        for (let i = s.targets.length - 1; i >= 0; i--) {
          if (now - s.targets[i].born >= s.targets[i].ttl) {
            s.targets.splice(i, 1);
            if (s.combo > 1) {
              s.combo = 1;
              setCombo(1);
            }
          }
        }

        // Ramp spawn cadence smoothly as timer progresses
        const spawnInterval = Math.max(540, 1020 - (elapsed / GAME_DURATION_MS) * 420);
        if (s.targets.length < 3 && (s.lastSpawn === 0 || now - s.lastSpawn > spawnInterval)) {
          spawnTarget(now);
          s.lastSpawn = now;
        }

        if (remainingMs <= 0) {
          s.mode = 'gameover';
          s.targets = [];
          const acc = s.clicks > 0 ? Math.round((s.hits / s.clicks) * 100) : 0;
          setAccuracy(acc);
          if (s.score > s.best) {
            s.best = s.score;
            setBest(s.score);
            try {
              window.localStorage.setItem(BEST_KEY, String(s.score));
            } catch {
              // ignore
            }
          }
          setMode('gameover');
        }
      }

      ctx.clearRect(0, 0, size, size);

      const isDark = document.documentElement.dataset.theme === 'dark';
      const accentRgb = isDark ? '245, 176, 65' : '184, 107, 0';
      const goldRgb = isDark ? '253, 224, 71' : '217, 119, 6';
      const goldCoreRgb = isDark ? '254, 240, 138' : '234, 150, 12';
      const slateRgb = isDark ? '148, 163, 184' : '71, 85, 105';
      const nodeRgb = isDark ? '203, 213, 225' : '30, 41, 59';

      // Soft radial core glow (adaptive for light & dark surfaces)
      const bgGrad = ctx.createRadialGradient(center, center, 16, center, center, 188);
      bgGrad.addColorStop(
        0,
        s.mode === 'playing' ? `rgba(${accentRgb}, ${isDark ? 0.09 : 0.11})` : `rgba(${accentRgb}, ${isDark ? 0.055 : 0.075})`,
      );
      bgGrad.addColorStop(0.6, isDark ? 'rgba(19, 28, 46, 0.14)' : 'rgba(22, 26, 34, 0.035)');
      bgGrad.addColorStop(1, isDark ? 'rgba(11, 15, 23, 0)' : 'rgba(247, 245, 240, 0)');
      ctx.fillStyle = bgGrad;
      ctx.beginPath();
      ctx.arc(center, center, 188, 0, Math.PI * 2);
      ctx.fill();

      // Rotating telemetry orbital rings
      ctx.save();
      ctx.translate(center + parallaxX * 0.2, center + parallaxY * 0.2);

      // Outer faint ring
      ctx.strokeStyle = `rgba(${slateRgb}, ${isDark ? 0.14 : 0.2})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, 182, 0, Math.PI * 2);
      ctx.stroke();

      // Mid dashed rotating orbital arc
      ctx.save();
      ctx.rotate(prefersReduced ? 0 : tick * 0.16);
      ctx.setLineDash([4, 9]);
      ctx.strokeStyle =
        s.mode === 'playing'
          ? `rgba(${accentRgb}, ${isDark ? 0.28 : 0.36})`
          : `rgba(${slateRgb}, ${isDark ? 0.2 : 0.28})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, 132, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Inner counter-rotating ring
      ctx.save();
      ctx.rotate(prefersReduced ? 0 : -tick * 0.24);
      ctx.strokeStyle = `rgba(${accentRgb}, ${isDark ? 0.18 : 0.26})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, 74, 0.2, Math.PI * 1.45);
      ctx.stroke();
      ctx.restore();

      ctx.restore();

      // Dual-channel live EEG waveform across the core
      const drawWave = (amp: number, freq: number, speed: number, color: string, width: number) => {
        ctx.beginPath();
        for (let x = 22; x <= size - 22; x += 3) {
          const norm = (x - center) / 145;
          const env = Math.exp(-norm * norm * 2.1);
          const pointerBoost = pointer.active
            ? Math.max(0, 1 - Math.abs(x - pointer.smoothX) / 90) * 6
            : 0;
          const y =
            center +
            parallaxY * 0.3 +
            Math.sin(x * freq - tick * speed) * (amp + pointerBoost) * env +
            Math.sin(x * (freq * 2.1) + tick * (speed * 0.65)) * (amp * 0.35) * env;
          if (x === 22) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.stroke();
      };

      drawWave(14, 0.065, 2.2, `rgba(${accentRgb}, ${isDark ? 0.36 : 0.52})`, 1.5);
      drawWave(9, 0.095, -1.6, `rgba(${slateRgb}, ${isDark ? 0.2 : 0.26})`, 1);

      // Update floaty nodes with organic buoyancy + soft spring containment
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.glow = Math.max(0, n.glow - 0.025);

        if (!prefersReduced) {
          // Gentle floaty sinusoidal drift
          n.x += n.vx + Math.sin(tick * 1.1 + n.phase) * 0.14;
          n.y += n.vy + Math.cos(tick * 0.9 + n.phase) * 0.14;

          // Gentle velocity damping so click impulses settle smoothly
          n.vx *= 0.992;
          n.vy *= 0.992;

          // Keep minimum floaty motion
          const spd = Math.hypot(n.vx, n.vy);
          const minSpd = n.layer === 0 ? 0.08 : 0.16;
          if (spd < minSpd && spd > 0.001) {
            n.vx = (n.vx / spd) * minSpd;
            n.vy = (n.vy / spd) * minSpd;
          }

          // Soft circular boundary containment
          const dxC = n.x - center;
          const dyC = n.y - center;
          const distC = Math.hypot(dxC, dyC);
          if (distC > 172) {
            n.vx -= (dxC / distC) * 0.035;
            n.vy -= (dyC / distC) * 0.035;
          }

          // Subtle magnetic float interaction near pointer (ambient mode)
          if (pointer.active && s.mode === 'ambient') {
            const dxP = n.x - pointer.x;
            const dyP = n.y - pointer.y;
            const distP = Math.hypot(dxP, dyP);
            if (distP > 18 && distP < 88) {
              n.x += (dxP / distP) * 0.55;
              n.y += (dyP / distP) * 0.55;
              n.glow = Math.max(n.glow, (1 - distP / 88) * 0.7);
            }
          }
        }
      }

      // Draw neural edges (skip far dust layer for cleaner look)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (a.layer === 0) continue;
        const ax = a.x + parallaxX * (a.layer * 0.45);
        const ay = a.y + parallaxY * (a.layer * 0.45);

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          if (b.layer === 0) continue;
          const bx = b.x + parallaxX * (b.layer * 0.45);
          const by = b.y + parallaxY * (b.layer * 0.45);
          const d = Math.hypot(ax - bx, ay - by);
          if (d < 88) {
            const boost = Math.max(a.glow, b.glow) * 0.35;
            const alpha = Math.min(0.75, (1 - d / 88) * (isDark ? 0.3 : 0.36) + boost);
            const isHot = a.layer === 2 || b.layer === 2 || boost > 0.12;
            ctx.strokeStyle = isHot
              ? `rgba(${accentRgb}, ${alpha.toFixed(3)})`
              : `rgba(${slateRgb}, ${(alpha * 0.7).toFixed(3)})`;
            ctx.lineWidth = isHot ? 1.15 : 0.8;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }

        // Luminous cursor tether filaments in ambient mode
        if (pointer.active && s.mode === 'ambient') {
          const dp = Math.hypot(ax - pointer.x, ay - pointer.y);
          if (dp < 92) {
            const alpha = (1 - dp / 92) * (isDark ? 0.42 : 0.52);
            ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const n of nodes) {
        const nx = n.x + parallaxX * (n.layer * 0.45);
        const ny = n.y + parallaxY * (n.layer * 0.45);
        const pulse = prefersReduced ? 0.85 : 0.65 + 0.35 * Math.sin(tick * 2.2 + n.phase);
        const radius = n.baseR + n.glow * 1.8;

        if (n.layer === 2 || n.glow > 0.25) {
          ctx.beginPath();
          ctx.arc(nx, ny, radius + 3.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${accentRgb}, ${(0.12 + n.glow * 0.25).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(nx, ny, radius, 0, Math.PI * 2);
        if (n.layer === 2 || n.glow > 0.3) {
          ctx.fillStyle = `rgba(${accentRgb}, ${Math.min(1, pulse + n.glow * 0.4).toFixed(3)})`;
        } else if (n.layer === 1) {
          ctx.fillStyle = `rgba(${nodeRgb}, ${(pulse * (isDark ? 0.72 : 0.68)).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(${slateRgb}, ${(pulse * (isDark ? 0.38 : 0.42)).toFixed(3)})`;
        }
        ctx.fill();
      }

      // Draw active game targets
      if (s.mode === 'playing') {
        for (const t of s.targets) {
          const progress = Math.min(1, (now - t.born) / t.ttl);
          const ringR = 26 * (1 - progress * 0.65) + 4;
          const fade = progress > 0.82 ? (1 - progress) / 0.18 : 1;

          // Outer countdown ring
          ctx.beginPath();
          ctx.arc(t.x, t.y, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = t.gold
            ? `rgba(${goldRgb}, ${(0.92 * fade).toFixed(3)})`
            : `rgba(${accentRgb}, ${(0.88 * fade).toFixed(3)})`;
          ctx.lineWidth = t.gold ? 2.2 : 1.8;
          ctx.stroke();

          // Soft halo
          ctx.beginPath();
          ctx.arc(t.x, t.y, 13, 0, Math.PI * 2);
          ctx.fillStyle = t.gold
            ? `rgba(${goldRgb}, ${(0.24 * fade).toFixed(3)})`
            : `rgba(${accentRgb}, ${(0.2 * fade).toFixed(3)})`;
          ctx.fill();

          // Core target dot
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.gold ? 6.5 : 5.5, 0, Math.PI * 2);
          ctx.fillStyle = t.gold
            ? `rgba(${goldCoreRgb}, ${fade.toFixed(3)})`
            : `rgba(${accentRgb}, ${fade.toFixed(3)})`;
          ctx.fill();
        }
      }

      // Draw synaptic ripples
      for (let i = s.ripples.length - 1; i >= 0; i--) {
        const r = s.ripples[i];
        r.r += 2.8;
        r.alpha *= 0.93;
        if (r.r >= r.maxR || r.alpha < 0.02) {
          s.ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        const rippleColor = r.color === '148, 163, 184' ? slateRgb : accentRgb;
        ctx.strokeStyle = `rgba(${rippleColor}, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Draw particles
      for (let i = s.particles.length - 1; i >= 0; i--) {
        const p = s.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.life -= 0.032;
        if (p.life <= 0) {
          s.particles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(${goldCoreRgb}, ${p.life.toFixed(3)})`
          : `rgba(${accentRgb}, ${p.life.toFixed(3)})`;
        ctx.fill();
      }

      // Draw floating score pops
      for (let i = s.floatTexts.length - 1; i >= 0; i--) {
        const ft = s.floatTexts[i];
        ft.y -= 0.75;
        ft.life -= 0.028;
        if (ft.life <= 0) {
          s.floatTexts.splice(i, 1);
          continue;
        }
        ctx.font = '600 13px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = ft.gold
          ? `rgba(${goldRgb}, ${ft.life.toFixed(3)})`
          : `rgba(${accentRgb}, ${ft.life.toFixed(3)})`;
        ctx.fillText(ft.text, ft.x, ft.y);
      }

      // Subtle pointer reticle in ambient/game mode
      if (pointer.active && s.mode !== 'gameover') {
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, s.mode === 'playing' ? 10 : 7, 0, Math.PI * 2);
        ctx.strokeStyle =
          s.mode === 'playing'
            ? `rgba(${accentRgb}, ${isDark ? 0.55 : 0.65})`
            : `rgba(${accentRgb}, ${isDark ? 0.3 : 0.42})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      if (!prefersReduced || s.mode === 'playing') {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <div className={`neural-wrap${mobileOpen ? ' is-mobile-open' : ''}`}>
      <button
        type="button"
        className="neural-mobile-trigger"
        onClick={launchMobileGame}
      >
        <span className="neural-mobile-trigger__dot" aria-hidden="true" />
        <span>Play Synapse Lock mini-game</span>
        <span aria-hidden="true">→</span>
      </button>

      <div className={`neural-stage${mode === 'playing' ? ' is-playing' : ''}`}>
        <canvas
          ref={canvasRef}
          className="neural-canvas"
          role="img"
          aria-label={
            mode === 'playing'
              ? 'Synapse Lock mini-game canvas: click glowing amber signals before their rings collapse.'
              : 'Interactive neural constellation and EEG wave canvas. Move your pointer or click to emit synaptic pulses.'
          }
        />

        {mode === 'gameover' && (
          <div className="neural-overlay" role="status" aria-live="polite">
            <span className="neural-overlay__eyebrow">SYNAPSE LOCK · COMPLETE</span>
            <strong className="neural-overlay__score">{score} pts</strong>
            <div className="neural-overlay__stats">
              <span>Best {best}</span>
              <span>·</span>
              <span>Accuracy {accuracy}%</span>
            </div>
            <div className="neural-overlay__actions">
              <button type="button" className="neural-btn neural-btn--accent" onClick={startGame}>
                Play again
              </button>
              <button type="button" className="neural-btn" onClick={exitGame}>
                Ambient
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="neural-hud">
        {mode === 'ambient' && (
          <>
            <span className="neural-hint">Click field to pulse</span>
            <button type="button" className="neural-btn neural-btn--accent" onClick={startGame}>
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="6 3 20 12 6 21 6 3" />
              </svg>
              Game mode
            </button>
          </>
        )}

        {mode === 'playing' && (
          <>
            <div className="neural-stats" aria-live="polite">
              <span>
                SCORE <strong>{String(score).padStart(2, '0')}</strong>
              </span>
              <span>
                COMBO <strong className="accent">×{combo}</strong>
              </span>
              <span>
                TIME <strong>{timeLeft}s</strong>
              </span>
            </div>
            <button type="button" className="neural-btn" onClick={exitGame}>
              Exit
            </button>
          </>
        )}

        {mode === 'gameover' && (
          <>
            <span className="neural-hint">Best score: {best}</span>
            <button type="button" className="neural-btn" onClick={exitGame}>
              Back to ambient
            </button>
          </>
        )}
      </div>
    </div>
  );
}
