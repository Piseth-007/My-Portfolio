import React, { useEffect, useRef } from 'react';

/**
 * Subtle animated topographic contour-line background rendered on HTML5 Canvas.
 * Uses marching-squares elevation isolines with smooth time drift and gentle mouse parallax.
 */
export default function BackgroundLines() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let time = 0;

    const mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e) => {
      mouse.targetX = e.clientX / Math.max(window.innerWidth, 1);
      mouse.targetY = e.clientY / Math.max(window.innerHeight, 1);
    };

    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Smooth elevation field combining multi-frequency harmonic ridges
    const sampleField = (x, y, t, mx, my) => {
      const nx = x * 0.0021 + (mx - 0.5) * 0.18;
      const ny = y * 0.0021 + (my - 0.5) * 0.18;

      const w1 = Math.sin(nx * 2.1 + t * 0.45) * Math.cos(ny * 1.8 - t * 0.32);
      const w2 = Math.sin((nx + ny) * 1.45 - t * 0.28) * 0.65;
      const w3 = Math.cos((nx * 1.3 - ny * 2.2) + t * 0.21) * 0.45;
      return (w1 + w2 + w3) / 2.1;
    };

    const lerp = (a, b, va, vb, level) => {
      const denom = vb - va;
      if (Math.abs(denom) < 1e-5) return 0.5;
      return Math.max(0, Math.min(1, (level - va) / denom));
    };

    const levels = [-0.72, -0.54, -0.36, -0.18, 0.0, 0.18, 0.36, 0.54, 0.72];

    const render = () => {
      time += 0.0045;
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const cell = width < 768 ? 38 : 34;
      const cols = Math.ceil(width / cell) + 1;
      const rows = Math.ceil(height / cell) + 1;

      // Precompute scalar grid
      const grid = new Float32Array((cols + 1) * (rows + 1));
      for (let r = 0; r <= rows; r++) {
        const py = r * cell;
        for (let c = 0; c <= cols; c++) {
          grid[r * (cols + 1) + c] = sampleField(c * cell, py, time, mouse.x, mouse.y);
        }
      }

      ctx.lineWidth = 1;

      for (let li = 0; li < levels.length; li++) {
        const level = levels[li];
        const isAccentIndex = li === 4; // subtle cyan index contour line
        ctx.strokeStyle = isAccentIndex
          ? 'rgba(0, 188, 212, 0.13)'
          : 'rgba(16, 18, 20, 0.055)';

        ctx.beginPath();

        for (let r = 0; r < rows; r++) {
          const y = r * cell;
          const rowOffset = r * (cols + 1);
          const nextRowOffset = (r + 1) * (cols + 1);

          for (let c = 0; c < cols; c++) {
            const x = c * cell;
            const v0 = grid[rowOffset + c]; // top-left
            const v1 = grid[rowOffset + c + 1]; // top-right
            const v2 = grid[nextRowOffset + c + 1]; // bottom-right
            const v3 = grid[nextRowOffset + c]; // bottom-left

            let state = 0;
            if (v0 >= level) state |= 8;
            if (v1 >= level) state |= 4;
            if (v2 >= level) state |= 2;
            if (v3 >= level) state |= 1;

            if (state === 0 || state === 15) continue;

            const topX = x + lerp(x, x + cell, v0, v1, level) * cell;
            const topY = y;
            const rightX = x + cell;
            const rightY = y + lerp(y, y + cell, v1, v2, level) * cell;
            const bottomX = x + lerp(x, x + cell, v3, v2, level) * cell;
            const bottomY = y + cell;
            const leftX = x;
            const leftY = y + lerp(y, y + cell, v0, v3, level) * cell;

            switch (state) {
              case 1:
              case 14:
                ctx.moveTo(leftX, leftY);
                ctx.lineTo(bottomX, bottomY);
                break;
              case 2:
              case 13:
                ctx.moveTo(bottomX, bottomY);
                ctx.lineTo(rightX, rightY);
                break;
              case 3:
              case 12:
                ctx.moveTo(leftX, leftY);
                ctx.lineTo(rightX, rightY);
                break;
              case 4:
              case 11:
                ctx.moveTo(topX, topY);
                ctx.lineTo(rightX, rightY);
                break;
              case 5:
                ctx.moveTo(leftX, leftY);
                ctx.lineTo(topX, topY);
                ctx.moveTo(bottomX, bottomY);
                ctx.lineTo(rightX, rightY);
                break;
              case 6:
              case 9:
                ctx.moveTo(topX, topY);
                ctx.lineTo(bottomX, bottomY);
                break;
              case 7:
              case 8:
                ctx.moveTo(leftX, leftY);
                ctx.lineTo(topX, topY);
                break;
              case 10:
                ctx.moveTo(topX, topY);
                ctx.lineTo(rightX, rightY);
                ctx.moveTo(leftX, leftY);
                ctx.lineTo(bottomX, bottomY);
                break;
              default:
                break;
            }
          }
        }

        ctx.stroke();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Animated Marching-Squares Topographic Contours */}
      <canvas ref={canvasRef} className="h-full w-full opacity-90" />

      {/* Subtle architectural vertical guide lines */}
      <div className="mx-auto grid h-full max-w-[1440px] grid-cols-4 px-6 md:px-12">
        <div className="border-l border-[#DDE3E2]/45" />
        <div className="border-l border-[#DDE3E2]/30" />
        <div className="border-l border-[#DDE3E2]/30" />
        <div className="border-x border-[#DDE3E2]/45" />
      </div>

      {/* Ultra-fine film grain texture */}
      <div className="bg-grain absolute inset-0" />
    </div>
  );
}
