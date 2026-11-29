import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const CANVAS_W = 768;
const CANVAS_H = 1024;

// Timing (ms) for the scratch trail before the original portrait smoothly reappears
const HOLD_DURATION_MS = 160;
const FADE_DURATION_MS = 880;
const TOTAL_LIFE_MS = HOLD_DURATION_MS + FADE_DURATION_MS;

export default function ScratchPortrait({ onProgressChange }) {
  const containerRef = useRef(null);
  const displayCanvasRef = useRef(null);
  const fxCanvasRef = useRef(null);

  // Offscreen compositing canvases
  const maskCanvasRef = useRef(null);
  const goldWorkCanvasRef = useRef(null);

  const origImgRef = useRef(null);
  const goldImgRef = useRef(null);
  const imagesLoadedRef = useRef(false);

  // Active transient scratch-trail nodes & sparks
  const trailNodesRef = useRef([]);
  const particlesRef = useRef([]);
  const lastPointRef = useRef(null);
  const pointerPosRef = useRef({ x: -200, y: -200, active: false, isDown: false });
  const needsInitialRenderRef = useRef(true);
  const lastReportedIntensityRef = useRef(0);

  const [isLoaded, setIsLoaded] = useState(false);
  const [isSweeping, setIsSweeping] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = CANVAS_W;
    maskCanvas.height = CANVAS_H;
    maskCanvasRef.current = maskCanvas;

    const goldWorkCanvas = document.createElement('canvas');
    goldWorkCanvas.width = CANVAS_W;
    goldWorkCanvas.height = CANVAS_H;
    goldWorkCanvasRef.current = goldWorkCanvas;

    let loadedCount = 0;
    const origImg = new Image();
    const goldImg = new Image();

    const onAssetLoad = () => {
      loadedCount++;
      if (loadedCount === 2) {
        origImgRef.current = origImg;
        goldImgRef.current = goldImg;
        imagesLoadedRef.current = true;
        needsInitialRenderRef.current = true;
        setIsLoaded(true);
      }
    };

    const baseUrl = import.meta.env.BASE_URL || './';
    origImg.onload = onAssetLoad;
    goldImg.onload = onAssetLoad;
    origImg.src = `${baseUrl}portraits/portrait-original.png?v=2`;
    goldImg.src = `${baseUrl}portraits/portrait-gold.png?v=2`;

    let rafId;

    const renderLoop = (now) => {
      const displayCanvas = displayCanvasRef.current;
      const fxCanvas = fxCanvasRef.current;
      const nodes = trailNodesRef.current;

      // Prune expired trail nodes
      for (let i = nodes.length - 1; i >= 0; i--) {
        if (now - nodes[i].bornAt >= TOTAL_LIFE_MS) {
          nodes.splice(i, 1);
        }
      }

      const hasActiveTrail = nodes.length > 0;

      // Report live trail intensity (0-100%) throttled by integer change
      if (onProgressChange) {
        const rawIntensity = Math.min(100, Math.round((nodes.length / 42) * 100));
        if (rawIntensity !== lastReportedIntensityRef.current) {
          lastReportedIntensityRef.current = rawIntensity;
          onProgressChange(rawIntensity);
          setIsSweeping(rawIntensity > 0);
        }
      }

      if ((hasActiveTrail || needsInitialRenderRef.current) && imagesLoadedRef.current && displayCanvas) {
        const mCanvas = maskCanvasRef.current;
        const mCtx = mCanvas.getContext('2d');
        const gCtx = goldWorkCanvasRef.current.getContext('2d');
        const dCtx = displayCanvas.getContext('2d');

        // 1. Rebuild transient scratch mask from active time-decaying stroke nodes
        mCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        mCtx.save();
        mCtx.globalCompositeOperation = 'source-over';

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const age = now - n.bornAt;
          let life = 1;
          if (age > HOLD_DURATION_MS) {
            const t = (age - HOLD_DURATION_MS) / FADE_DURATION_MS;
            // Cubic decay compensates for overlapping brush stamps for a silky heal-back curve
            life = Math.max(0, Math.pow(1 - t, 3));
          }

          // Scratch contracts slightly inward as the original image reappears
          const currentRadius = n.radius * (0.68 + 0.32 * life);

          // Main tactile scratch core
          const grad = mCtx.createRadialGradient(
            n.x,
            n.y,
            currentRadius * 0.52,
            n.x,
            n.y,
            currentRadius
          );
          grad.addColorStop(0, `rgba(255, 255, 255, ${life})`);
          grad.addColorStop(0.76, `rgba(255, 255, 255, ${life * 0.92})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

          mCtx.fillStyle = grad;
          mCtx.beginPath();
          mCtx.arc(n.x, n.y, currentRadius, 0, Math.PI * 2);
          mCtx.fill();

          // Directional scratch ridges perpendicular & parallel to motion vector
          const perpX = -Math.sin(n.angle);
          const perpY = Math.cos(n.angle);
          for (let b = 0; b < n.ridges.length; b++) {
            const ridge = n.ridges[b];
            const rx = n.x + perpX * ridge.offset * currentRadius;
            const ry = n.y + perpY * ridge.offset * currentRadius;
            const rr = currentRadius * ridge.scale;

            mCtx.save();
            mCtx.translate(rx, ry);
            mCtx.rotate(n.angle);
            mCtx.scale(1.45, 0.58);
            mCtx.fillStyle = `rgba(255, 255, 255, ${life * 0.85})`;
            mCtx.beginPath();
            mCtx.arc(0, 0, rr, 0, Math.PI * 2);
            mCtx.fill();
            mCtx.restore();
          }
        }
        mCtx.restore();

        // 2. Composite Gold Layer strictly inside transient scratch mask: m * Gold
        gCtx.globalCompositeOperation = 'source-over';
        gCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        if (hasActiveTrail) {
          gCtx.drawImage(goldImgRef.current, 0, 0, CANVAS_W, CANVAS_H);
          gCtx.globalCompositeOperation = 'destination-in';
          gCtx.drawImage(mCanvas, 0, 0, CANVAS_W, CANVAS_H);
        }

        // 3. Draw Original Layer masked by inverse scratch mask: (1 - m) * Original
        dCtx.globalCompositeOperation = 'source-over';
        dCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        dCtx.drawImage(origImgRef.current, 0, 0, CANVAS_W, CANVAS_H);

        if (hasActiveTrail) {
          dCtx.globalCompositeOperation = 'destination-out';
          dCtx.drawImage(mCanvas, 0, 0, CANVAS_W, CANVAS_H);

          // 4. Premultiplied additive blend ('lighter') -> exact (1 - m)*Orig + m*Gold with zero halo/dip
          dCtx.globalCompositeOperation = 'lighter';
          dCtx.drawImage(goldWorkCanvasRef.current, 0, 0, CANVAS_W, CANVAS_H);
          dCtx.globalCompositeOperation = 'source-over';
        }

        // Keep rendering one extra clean frame once trail finishes decaying so 100% pure original stays
        needsInitialRenderRef.current = hasActiveTrail;
      }

      // Render FX overlay (subtle cyan brush indicator + transient gold/cyan sparks)
      if (fxCanvas) {
        const fCtx = fxCanvas.getContext('2d');
        fCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);

        const parts = particlesRef.current;
        for (let i = parts.length - 1; i >= 0; i--) {
          const p = parts[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.05;
          if (p.life <= 0) {
            parts.splice(i, 1);
            continue;
          }
          fCtx.fillStyle = p.isCyan
            ? `rgba(0, 188, 212, ${p.life * 0.8})`
            : `rgba(238, 193, 74, ${p.life * 0.85})`;
          fCtx.beginPath();
          fCtx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          fCtx.fill();
        }

        if (pointerPosRef.current.active) {
          const { x, y, isDown } = pointerPosRef.current;
          const r = isDown ? 60 : 50;
          fCtx.strokeStyle = 'rgba(0, 188, 212, 0.72)';
          fCtx.lineWidth = 1.5;
          fCtx.beginPath();
          fCtx.arc(x, y, r, 0, Math.PI * 2);
          fCtx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);
    return () => window.cancelAnimationFrame(rafId);
  }, [onProgressChange]);

  const toCanvasCoords = (e) => {
    const canvas = displayCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_W,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_H,
    };
  };

  const spawnScratchTrail = (x0, y0, x1, y1, radiusBoost = 1) => {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const dist = Math.hypot(dx, dy);
    const angle = dist > 0.5 ? Math.atan2(dy, dx) : 0;

    // Dynamic brush width responds subtly to sweep velocity (wide enough to reveal shoulder guardians)
    const velocityBoost = Math.min(1.35, 1 + dist / 130);
    const baseRadius = 64 * radiusBoost * velocityBoost;

    const step = Math.max(12, baseRadius * 0.38);
    const steps = Math.max(1, Math.ceil(dist / step));
    const now = performance.now();

    for (let i = 0; i <= steps; i++) {
      const t = steps === 0 ? 1 : i / steps;
      const cx = x0 + dx * t;
      const cy = y0 + dy * t;

      trailNodesRef.current.push({
        x: cx,
        y: cy,
        angle,
        radius: baseRadius,
        bornAt: now,
        ridges: [
          { offset: -0.62, scale: 0.42 },
          { offset: 0.58, scale: 0.38 },
          { offset: (Math.random() - 0.5) * 0.9, scale: 0.32 },
        ],
      });
    }

    // Cap maximum active nodes so extreme rapid shaking stays locked at 60fps
    if (trailNodesRef.current.length > 220) {
      trailNodesRef.current.splice(0, trailNodesRef.current.length - 220);
    }

    // Subtle sparks at active scratch head
    if (particlesRef.current.length < 36 && dist > 2) {
      const ang = angle + Math.PI + (Math.random() - 0.5) * 1.4;
      const spd = 0.7 + Math.random() * 2.0;
      particlesRef.current.push({
        x: x1 + (Math.random() - 0.5) * baseRadius * 0.6,
        y: y1 + (Math.random() - 0.5) * baseRadius * 0.6,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.3,
        life: 1,
        size: 1.4 + Math.random() * 2.0,
        isCyan: Math.random() > 0.65,
      });
    }

    needsInitialRenderRef.current = true;
  };

  const handlePointerDown = (e) => {
    if (e.pointerType === 'touch') {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    pointerPosRef.current.isDown = true;
    const pt = toCanvasCoords(e);
    pointerPosRef.current.x = pt.x;
    pointerPosRef.current.y = pt.y;
    pointerPosRef.current.active = true;
    lastPointRef.current = pt;
    spawnScratchTrail(pt.x, pt.y, pt.x + 0.1, pt.y + 0.1, 1.18);
  };

  const handlePointerMove = (e) => {
    if (!imagesLoadedRef.current) return;

    if (containerRef.current && e.pointerType === 'mouse') {
      const rect = containerRef.current.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      setTilt({ x: nx * 6, y: ny * 5 });
    }

    const pt = toCanvasCoords(e);
    pointerPosRef.current.x = pt.x;
    pointerPosRef.current.y = pt.y;
    pointerPosRef.current.active = true;

    // On mouse: sweeping or dragging reveals the transient gold scratch trail; on touch: dragging reveals it
    if (e.pointerType === 'mouse' || pointerPosRef.current.isDown) {
      const prev = lastPointRef.current || pt;
      const boost = pointerPosRef.current.isDown ? 1.2 : 1.0;
      spawnScratchTrail(prev.x, prev.y, pt.x, pt.y, boost);
      lastPointRef.current = pt;
    }
  };

  const handlePointerUpOrLeave = (e) => {
    pointerPosRef.current.isDown = false;
    lastPointRef.current = null;
    if (e.type === 'pointerleave') {
      pointerPosRef.current.active = false;
      setTilt({ x: 0, y: 0 });
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative flex w-full flex-col items-center justify-end select-none"
    >
      {/* Subtle architectural geometric frame behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-8 bottom-0 border border-[#DDE3E2]/80 bg-gradient-to-b from-white/35 via-white/10 to-transparent sm:inset-x-10"
      >
        <span className="absolute -top-px -left-px h-2.5 w-2.5 border-t-[1.5px] border-l-[1.5px] border-[#101214]" />
        <span className="absolute -top-px -right-px h-2.5 w-2.5 border-t-[1.5px] border-r-[1.5px] border-[#101214]" />
        <span className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b-[1.5px] border-l-[1.5px] border-[#101214]" />
        <span className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b-[1.5px] border-r-[1.5px] border-[#101214]" />

        <div className="absolute inset-x-0 top-1/3 border-t border-dashed border-[#DDE3E2]/70" />
        <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-[#DDE3E2]/60" />

        <div className="font-mono-tech flex items-center justify-between px-3.5 py-2.5 text-[9px] tracking-[0.2em] text-[#929A9C] uppercase">
          <span>ID // PORTRAIT_LAYER_01</span>
          <span className={isSweeping ? 'text-[#00BCD4]' : ''}>
            {isSweeping ? 'GOLD TRAIL // ACTIVE' : 'SURFACE // STANDBY'}
          </span>
        </div>
      </div>

      {/* Floating + Parallax Interactive Portrait Stage */}
      <motion.div
        animate={{
          y: [0, -5, 0],
          x: tilt.x,
        }}
        transition={{
          y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
          x: { type: 'spring', stiffness: 120, damping: 20 },
        }}
        className="relative z-10 w-full max-w-[420px] sm:max-w-[460px] lg:max-w-[500px] xl:max-w-[530px]"
      >
        {!isLoaded && (
          <div className="aspect-[3/4] w-full animate-pulse bg-[#DDE3E2]/35" />
        )}

        <div
          data-cursor="scratch"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrLeave}
          onPointerCancel={handlePointerUpOrLeave}
          onPointerLeave={handlePointerUpOrLeave}
          style={{ touchAction: 'none' }}
          className={`relative aspect-[3/4] w-full cursor-crosshair transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <canvas
            ref={displayCanvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            aria-label="Interactive portrait of Leang Piseth. Sweep cursor or drag across the portrait to momentarily scratch and reveal the metallic gold sculpture underneath."
            role="img"
            className="block h-full w-full object-contain drop-shadow-[0_22px_38px_rgba(16,18,20,0.10)]"
          />
          <canvas
            ref={fxCanvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-contain"
          />
        </div>
      </motion.div>

      {/* Subtle Instruction Pill */}
      <div className="relative z-20 -mt-2 flex items-center justify-center gap-2.5 border border-[#DDE3E2] bg-[#F4F6F5]/95 px-4 py-2 shadow-[0_8px_24px_rgba(16,18,20,0.05)] backdrop-blur-md">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-[#00BCD4]" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00BCD4]" />
        </span>

        <span className="font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#101214] uppercase">
          SCRATCH TO DISCOVER ANOTHER SIDE
        </span>
      </div>
    </div>
  );
}
