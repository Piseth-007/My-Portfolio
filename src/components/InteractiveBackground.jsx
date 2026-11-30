import React, { useEffect, useRef } from 'react';

/**
 * Clean interactive spreading-wave background:
 * - Expanding water-ripple waves triggered by cursor movement, clicks/taps, and calm idle drops
 * - Background dot matrix physically ripples, lifts, and shimmers in cyan as each wave crest passes
 */
export default function InteractiveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId;
    let width = 0;
    let height = 0;
    let lastAmbientAt = performance.now();
    let lastTrailAt = 0;
    let lastTrailPos = { x: -1000, y: -1000 };

    const pointer = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      active: false,
    };

    // Active spreading waves: { x, y, radius, maxRadius, speed, strength }
    const waves = [];

    const spawnWave = (x, y, { maxRadius = 260, speed = 3.0, strength = 0.85 } = {}) => {
      if (prefersReducedMotion) return;
      waves.push({
        x,
        y,
        radius: 2,
        maxRadius,
        speed,
        strength,
      });
      if (waves.length > 14) {
        waves.shift();
      }
    };

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      pointer.targetX = x;
      pointer.targetY = y;

      if (!pointer.active) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      }

      const now = performance.now();
      const moved = Math.hypot(x - lastTrailPos.x, y - lastTrailPos.y);
      if (moved > 64 && now - lastTrailAt > 120) {
        spawnWave(x, y, { maxRadius: 230, speed: 3.1, strength: 0.72 });
        lastTrailPos = { x, y };
        lastTrailAt = now;
      }
    };

    const handlePointerDown = (e) => {
      spawnWave(e.clientX, e.clientY, {
        maxRadius: 420,
        speed: 4.5,
        strength: 1.15,
      });
      // Subtle secondary echo ripple
      setTimeout(() => {
        spawnWave(e.clientX, e.clientY, {
          maxRadius: 300,
          speed: 3.4,
          strength: 0.65,
        });
      }, 150);
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    handleResize();
    // Spawn one gentle welcome wave on load
    spawnWave(window.innerWidth * 0.65, window.innerHeight * 0.35, {
      maxRadius: 340,
      speed: 2.8,
      strength: 0.85,
    });

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave, { passive: true });

    const spacing = 32;
    const bandWidth = 52;

    const render = (now) => {
      // Spawn calm autonomous water-drop ripple every ~3s so background stays gently alive
      if (!prefersReducedMotion && now - lastAmbientAt > 2900) {
        spawnWave(
          width * (0.12 + Math.random() * 0.76),
          height * (0.12 + Math.random() * 0.76),
          { maxRadius: 290, speed: 2.3, strength: 0.68 }
        );
        lastAmbientAt = now;
      }

      if (pointer.active) {
        pointer.x += (pointer.targetX - pointer.x) * 0.14;
        pointer.y += (pointer.targetY - pointer.y) * 0.14;
      } else {
        pointer.x += (-1000 - pointer.x) * 0.05;
        pointer.y += (-1000 - pointer.y) * 0.05;
      }

      // Advance & prune expanding waves
      for (let i = waves.length - 1; i >= 0; i--) {
        waves[i].radius += waves[i].speed;
        if (waves[i].radius >= waves[i].maxRadius) {
          waves.splice(i, 1);
        }
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Soft ambient cursor glow
      if (pointer.x > -400 && pointer.y > -400) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          240
        );
        glow.addColorStop(0, 'rgba(8, 145, 178, 0.055)');
        glow.addColorStop(1, 'rgba(8, 145, 178, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Delicate expanding wave rings
      for (let i = 0; i < waves.length; i++) {
        const w = waves[i];
        const progress = w.radius / w.maxRadius;
        const life = Math.pow(1 - progress, 1.8) * w.strength;
        if (life <= 0.01) continue;

        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(8, 145, 178, ${(life * 0.22).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // 3. Dot grid reacting to passing spreading wave crests
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      for (let r = 0; r < rows; r++) {
        const baseY = offsetY + r * spacing;
        for (let c = 0; c < cols; c++) {
          const baseX = offsetX + c * spacing;

          let dispX = 0;
          let dispY = 0;
          let energy = 0;

          // Sum displacement & energy from all nearby wave crests
          for (let i = 0; i < waves.length; i++) {
            const w = waves[i];
            const dx = baseX - w.x;
            const dy = baseY - w.y;

            // Fast bounding-box reject before sqrt
            const maxReach = w.radius + bandWidth;
            if (Math.abs(dx) > maxReach || Math.abs(dy) > maxReach) continue;

            const dist = Math.hypot(dx, dy);
            const crestDelta = Math.abs(dist - w.radius);

            if (crestDelta < bandWidth) {
              const bell = 0.5 * (1 + Math.cos((crestDelta / bandWidth) * Math.PI));
              const life = Math.pow(1 - w.radius / w.maxRadius, 1.5) * w.strength;
              const amp = bell * life;

              energy += amp;
              if (dist > 0.5) {
                dispX += (dx / dist) * amp * 6.5;
                dispY += (dy / dist) * amp * 6.5;
              }
            }
          }

          const clampedEnergy = Math.min(1, energy);
          const drawX = baseX + dispX;
          const drawY = baseY + dispY;
          const radius = 1.05 + clampedEnergy * 1.65;

          ctx.beginPath();
          ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);

          if (clampedEnergy > 0.04) {
            const alpha = 0.18 + clampedEnergy * 0.58;
            ctx.fillStyle = `rgba(8, 145, 178, ${alpha.toFixed(3)})`;
          } else {
            ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
          }
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
