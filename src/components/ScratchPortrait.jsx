import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

const CANVAS_W = 768;
const CANVAS_H = 1024;

// Resolution of the procedural multi-octave paper-fiber dissolve buffer (exact 3:4 ratio)
const DISSOLVE_W = 300;
const DISSOLVE_H = 400;

const HOLD_DURATION_MS = 160;
const FADE_DURATION_MS = 880;
const TOTAL_LIFE_MS = HOLD_DURATION_MS + FADE_DURATION_MS;

const AUTO_SWAP_INTERVAL_MS = 15000; // Auto-swap every 15 seconds
const SWAP_DURATION_MS = 1850; // Organic paper dissolve duration

const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

/**
 * Generates a normalized multi-octave procedural paper-fiber noise field in [0.04..0.96]
 * combining large organic islands, medium torn contours, and fine fibrous grain.
 */
function buildPaperNoiseMap(width, height) {
  const hash2D = (ix, iy, seed) => {
    let n = ix * 374761393 + iy * 668265263 + seed * 1442695041;
    n = (n ^ (n >> 13)) * 1274126177;
    return ((n ^ (n >> 16)) >>> 0) / 4294967295;
  };

  const valueNoise = (x, y, freq, seed) => {
    const gx = (x / width) * freq;
    const gy = (y / height) * freq;
    const x0 = Math.floor(gx);
    const y0 = Math.floor(gy);
    const tx = gx - x0;
    const ty = gy - y0;
    const ux = tx * tx * (3 - 2 * tx);
    const uy = ty * ty * (3 - 2 * ty);

    const v00 = hash2D(x0, y0, seed);
    const v10 = hash2D(x0 + 1, y0, seed);
    const v01 = hash2D(x0, y0 + 1, seed);
    const v11 = hash2D(x0 + 1, y0 + 1, seed);

    const a = v00 + (v10 - v00) * ux;
    const b = v01 + (v11 - v01) * ux;
    return a + (b - a) * uy;
  };

  const out = new Float32Array(width * height);
  let minVal = Infinity;
  let maxVal = -Infinity;

  for (let y = 0; y < height; y++) {
    const ny = y / height;
    for (let x = 0; x < width; x++) {
      const nx = x / width;

      // 4 octaves: coarse islands + torn edges + fibrous paper grain
      const o1 = valueNoise(x, y, 4.5, 11) * 0.50;
      const o2 = valueNoise(x, y, 10.5, 29) * 0.26;
      const o3 = valueNoise(x, y, 24.0, 53) * 0.15;
      const o4 = valueNoise(x, y, 56.0, 97) * 0.09;

      // Slight organic directional bias so paper begins dissolving from outer edges inward
      const dx = nx - 0.5;
      const dy = ny - 0.55;
      const edgeBias = (1 - Math.min(1, Math.hypot(dx * 1.35, dy * 1.15))) * 0.28;

      const v = o1 + o2 + o3 + o4 + edgeBias;
      out[y * width + x] = v;
      if (v < minVal) minVal = v;
      if (v > maxVal) maxVal = v;
    }
  }

  const range = maxVal - minVal || 1;
  for (let i = 0; i < out.length; i++) {
    out[i] = 0.04 + ((out[i] - minVal) / range) * 0.92;
  }

  return out;
}

const ScratchPortrait = forwardRef(function ScratchPortrait(
  { isReady = true, onModeChange },
  ref
) {
  const displayCanvasRef = useRef(null);
  const fxCanvasRef = useRef(null);
  const maskCanvasRef = useRef(null);
  const goldWorkCanvasRef = useRef(null);
  const glowWorkCanvasRef = useRef(null);

  // Low-overhead offscreen canvases for real-time paper-fiber threshold & rim
  const dissolveSmallCanvasRef = useRef(null);
  const rimSmallCanvasRef = useRef(null);
  const noiseMapRef = useRef(null);

  const origImgRef = useRef(null);
  const goldImgRef = useRef(null);
  const imagesLoadedRef = useRef(false);

  const trailNodesRef = useRef([]);
  const flakesRef = useRef([]);
  const lastPointRef = useRef(null);
  const pointerPosRef = useRef({ x: -200, y: -200, active: false, isDown: false });
  const needsRenderRef = useRef(true);

  const isGoldModeRef = useRef(false);
  const swapStateRef = useRef({
    active: false,
    fromGold: false,
    toGold: true,
    startAt: 0,
    invertSweep: false,
  });
  const nextSwapAtRef = useRef(0);
  const triggerSwapFnRef = useRef(null);

  useEffect(() => {
    if (isReady && imagesLoadedRef.current) {
      nextSwapAtRef.current = performance.now() + AUTO_SWAP_INTERVAL_MS;
    }
  }, [isReady]);

  const [isLoaded, setIsLoaded] = useState(false);

  useImperativeHandle(ref, () => ({
    triggerSwap: () => {
      triggerSwapFnRef.current?.();
    },
  }));

  useEffect(() => {
    const createOffscreen = (w = CANVAS_W, h = CANVAS_H) => {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      return c;
    };

    maskCanvasRef.current = createOffscreen();
    goldWorkCanvasRef.current = createOffscreen();
    glowWorkCanvasRef.current = createOffscreen();
    dissolveSmallCanvasRef.current = createOffscreen(DISSOLVE_W, DISSOLVE_H);
    rimSmallCanvasRef.current = createOffscreen(DISSOLVE_W, DISSOLVE_H);

    // Build procedural paper-fiber noise map once
    noiseMapRef.current = buildPaperNoiseMap(DISSOLVE_W, DISSOLVE_H);

    const dsCtx = dissolveSmallCanvasRef.current.getContext('2d');
    const rsCtx = rimSmallCanvasRef.current.getContext('2d');
    const maskImgData = dsCtx.createImageData(DISSOLVE_W, DISSOLVE_H);
    const rimImgData = rsCtx.createImageData(DISSOLVE_W, DISSOLVE_H);
    const maskU32 = new Uint32Array(maskImgData.data.buffer);
    const rimU32 = new Uint32Array(rimImgData.data.buffer);
    let silhouetteMask = null;

    let loadedCount = 0;
    const origImg = new Image();
    const goldImg = new Image();

    const onAssetLoad = () => {
      loadedCount++;
      if (loadedCount === 2) {
        origImgRef.current = origImg;
        goldImgRef.current = goldImg;

        // Pre-sample combined portrait alpha at 300x400 so paper flakes only spawn on the figure
        dsCtx.clearRect(0, 0, DISSOLVE_W, DISSOLVE_H);
        dsCtx.drawImage(origImg, 0, 0, DISSOLVE_W, DISSOLVE_H);
        dsCtx.drawImage(goldImg, 0, 0, DISSOLVE_W, DISSOLVE_H);
        const silData = dsCtx.getImageData(0, 0, DISSOLVE_W, DISSOLVE_H).data;
        silhouetteMask = new Uint8Array(DISSOLVE_W * DISSOLVE_H);
        for (let i = 0; i < silhouetteMask.length; i++) {
          silhouetteMask[i] = silData[i * 4 + 3] > 90 ? 1 : 0;
        }
        dsCtx.clearRect(0, 0, DISSOLVE_W, DISSOLVE_H);

        imagesLoadedRef.current = true;
        needsRenderRef.current = true;
        nextSwapAtRef.current = performance.now() + AUTO_SWAP_INTERVAL_MS;
        setIsLoaded(true);
      }
    };

    const baseUrl = import.meta.env.BASE_URL || './';
    origImg.onload = onAssetLoad;
    goldImg.onload = onAssetLoad;
    origImg.src = `${baseUrl}portraits/portrait-original.png?v=3`;
    goldImg.src = `${baseUrl}portraits/portrait-gold.png?v=3`;

    const startSwap = (now) => {
      if (!imagesLoadedRef.current || swapStateRef.current.active) return;
      const fromGold = isGoldModeRef.current;
      const toGold = !fromGold;
      swapStateRef.current = {
        active: true,
        fromGold,
        toGold,
        startAt: now,
        invertSweep: Math.random() > 0.5,
      };
      nextSwapAtRef.current = now + AUTO_SWAP_INTERVAL_MS + SWAP_DURATION_MS;
      needsRenderRef.current = true;
    };

    triggerSwapFnRef.current = () => startSwap(performance.now());

    const handleVisibility = () => {
      if (!document.hidden) {
        nextSwapAtRef.current = performance.now() + AUTO_SWAP_INTERVAL_MS;
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    let rafId;

    const renderLoop = (now) => {
      const displayCanvas = displayCanvasRef.current;
      const fxCanvas = fxCanvasRef.current;
      const nodes = trailNodesRef.current;
      const flakes = flakesRef.current;

      if (
        imagesLoadedRef.current &&
        !swapStateRef.current.active &&
        nextSwapAtRef.current > 0 &&
        now >= nextSwapAtRef.current
      ) {
        startSwap(now);
      }

      let swapProgress = 0;
      let threshold = 0;
      if (swapStateRef.current.active) {
        const elapsed = now - swapStateRef.current.startAt;
        swapProgress = Math.min(1, elapsed / SWAP_DURATION_MS);
        threshold = easeInOutSine(swapProgress);

        if (swapProgress >= 1) {
          isGoldModeRef.current = swapStateRef.current.toGold;
          onModeChange?.(swapStateRef.current.toGold);
          swapStateRef.current.active = false;
          needsRenderRef.current = true;
        }
      }

      for (let i = nodes.length - 1; i >= 0; i--) {
        if (now - nodes[i].bornAt >= TOTAL_LIFE_MS) {
          nodes.splice(i, 1);
        }
      }

      const hasActiveTrail = nodes.length > 0;
      const isSwapping = swapStateRef.current.active;

      if (
        (isSwapping || hasActiveTrail || needsRenderRef.current) &&
        imagesLoadedRef.current &&
        displayCanvas
      ) {
        const mCanvas = maskCanvasRef.current;
        const mCtx = mCanvas.getContext('2d');
        const gCtx = goldWorkCanvasRef.current.getContext('2d');
        const dCtx = displayCanvas.getContext('2d');

        mCtx.globalCompositeOperation = 'source-over';
        mCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);

        if (isSwapping && noiseMapRef.current) {
          const noise = noiseMapRef.current;
          const { fromGold } = swapStateRef.current;
          const softEdge = 0.032; // Crisp fibrous torn-paper edge width
          const rimOuter = 0.052; // Warm toasted paper / golden ember rim width
          const totalPixels = DISSOLVE_W * DISSOLVE_H;

          for (let i = 0; i < totalPixels; i++) {
            const n = noise[i];
            const diff = threshold - n;

            // Compute dissolved fraction [0..1]
            let dissolved = 0;
            if (diff >= softEdge) {
              dissolved = 1;
            } else if (diff > -softEdge) {
              dissolved = (diff + softEdge) / (2 * softEdge);
            }

            // Gold visibility alpha: 0->1 when dissolving to Gold; 1->0 when dissolving back to Studio
            const goldAlpha = Math.round((fromGold ? 1 - dissolved : dissolved) * 255);
            // Little-endian ABGR pack: (alpha << 24) | 0x00FFFFFF
            maskU32[i] = goldAlpha > 0 ? ((goldAlpha << 24) | 0x00ffffff) >>> 0 : 0;

            // Paper dissolve boundary rim (parchment cream -> warm amber -> subtle charred sepia)
            const absDiff = diff < 0 ? -diff : diff;
            if (absDiff < rimOuter && swapProgress > 0.02 && swapProgress < 0.98) {
              const rimT = 1 - absDiff / rimOuter; // 1 right at torn edge, 0 outside
              const rimAlpha = Math.round(rimT * rimT * 235);

              let r, g, b;
              if (diff > 0) {
                // Inner freshly torn parchment / bright gold-cream fiber edge
                r = 255;
                g = 244;
                b = 214;
              } else if (absDiff < rimOuter * 0.5) {
                // Warm toasted amber paper edge
                r = 234;
                g = 162;
                b = 58;
              } else {
                // Subtle warm sepia paper char line
                r = 124;
                g = 74;
                b = 33;
              }
              rimU32[i] = ((rimAlpha << 24) | (b << 16) | (g << 8) | r) >>> 0;
            } else {
              rimU32[i] = 0;
            }
          }

          dsCtx.putImageData(maskImgData, 0, 0);
          rsCtx.putImageData(rimImgData, 0, 0);

          mCtx.imageSmoothingEnabled = true;
          mCtx.drawImage(dissolveSmallCanvasRef.current, 0, 0, CANVAS_W, CANVAS_H);

          // Spawn fluttering paper-fiber / gold-leaf flakes detaching strictly from the figure's dissolving edge
          if (flakes.length < 56 && swapProgress > 0.05 && swapProgress < 0.94 && silhouetteMask) {
            for (let attempt = 0; attempt < 10; attempt++) {
              const rx = Math.floor(10 + Math.random() * (DISSOLVE_W - 20));
              const ry = Math.floor(20 + Math.random() * (DISSOLVE_H - 30));
              const idx = ry * DISSOLVE_W + rx;
              if (silhouetteMask[idx] && Math.abs(noise[idx] - threshold) < 0.026) {
                const wx = (rx / DISSOLVE_W) * CANVAS_W;
                const wy = (ry / DISSOLVE_H) * CANVAS_H;
                // Only spawn flakes where the portrait actually exists (opaque pixel)
                flakes.push({
                  x: wx,
                  y: wy,
                  vx: (Math.random() - 0.35) * 1.9,
                  vy: -0.7 - Math.random() * 1.7,
                  rot: Math.random() * Math.PI * 2,
                  vRot: (Math.random() - 0.5) * 0.14,
                  w: 3.5 + Math.random() * 4.5,
                  h: 2.0 + Math.random() * 3.0,
                  life: 1,
                  isGold: Math.random() < 0.55,
                });
                break;
              }
            }
          }
        } else if (isGoldModeRef.current) {
          mCtx.fillStyle = '#FFFFFF';
          mCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        }

        // Interactive hover/scratch trail (reveals the opposite portrait!)
        if (hasActiveTrail && !isSwapping) {
          mCtx.save();
          mCtx.globalCompositeOperation = isGoldModeRef.current
            ? 'destination-out'
            : 'source-over';

          for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            const age = now - n.bornAt;
            let life = 1;
            if (age > HOLD_DURATION_MS) {
              const t = (age - HOLD_DURATION_MS) / FADE_DURATION_MS;
              life = Math.max(0, Math.pow(1 - t, 3));
            }

            const currentRadius = n.radius * (0.68 + 0.32 * life);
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
        }

        // Composite Gold strictly inside mCanvas -> m * Gold
        gCtx.globalCompositeOperation = 'source-over';
        gCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        gCtx.drawImage(goldImgRef.current, 0, 0, CANVAS_W, CANVAS_H);
        gCtx.globalCompositeOperation = 'destination-in';
        gCtx.drawImage(mCanvas, 0, 0, CANVAS_W, CANVAS_H);

        // Composite Original masked by (1 - m) + premultiplied Gold ('lighter')
        dCtx.globalCompositeOperation = 'source-over';
        dCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        dCtx.drawImage(origImgRef.current, 0, 0, CANVAS_W, CANVAS_H);
        dCtx.globalCompositeOperation = 'destination-out';
        dCtx.drawImage(mCanvas, 0, 0, CANVAS_W, CANVAS_H);
        dCtx.globalCompositeOperation = 'lighter';
        dCtx.drawImage(goldWorkCanvasRef.current, 0, 0, CANVAS_W, CANVAS_H);
        dCtx.globalCompositeOperation = 'source-over';

        needsRenderRef.current = isSwapping || hasActiveTrail;
      }

      // Render FX overlay: silhouette-clipped torn-paper rim + fluttering paper flakes + cursor ring
      if (fxCanvas) {
        const fCtx = fxCanvas.getContext('2d');
        fCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);

        if (isSwapping && displayCanvas && glowWorkCanvasRef.current && rimSmallCanvasRef.current) {
          const gwCanvas = glowWorkCanvasRef.current;
          const gwCtx = gwCanvas.getContext('2d');
          gwCtx.globalCompositeOperation = 'source-over';
          gwCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
          gwCtx.imageSmoothingEnabled = true;
          gwCtx.drawImage(rimSmallCanvasRef.current, 0, 0, CANVAS_W, CANVAS_H);

          // Clip paper-dissolve rim strictly inside the portrait silhouette
          gwCtx.globalCompositeOperation = 'destination-in';
          gwCtx.drawImage(displayCanvas, 0, 0, CANVAS_W, CANVAS_H);

          fCtx.drawImage(gwCanvas, 0, 0, CANVAS_W, CANVAS_H);
        }

        // Fluttering torn paper / gold-fiber flakes
        for (let i = flakes.length - 1; i >= 0; i--) {
          const fl = flakes[i];
          fl.x += fl.vx + Math.sin(now * 0.008 + i) * 0.35;
          fl.y += fl.vy;
          fl.rot += fl.vRot;
          fl.life -= 0.024;

          if (fl.life <= 0) {
            flakes.splice(i, 1);
            continue;
          }

          fCtx.save();
          fCtx.translate(fl.x, fl.y);
          fCtx.rotate(fl.rot);
          fCtx.scale(fl.life, fl.life * (0.65 + 0.35 * Math.cos(fl.rot * 2)));
          fCtx.fillStyle = fl.isGold
            ? `rgba(234, 179, 8, ${(fl.life * 0.78).toFixed(3)})`
            : `rgba(245, 238, 220, ${(fl.life * 0.85).toFixed(3)})`;
          fCtx.strokeStyle = `rgba(146, 64, 14, ${(fl.life * 0.35).toFixed(3)})`;
          fCtx.lineWidth = 0.6;

          fCtx.beginPath();
          fCtx.moveTo(-fl.w * 0.5, -fl.h * 0.3);
          fCtx.lineTo(fl.w * 0.45, -fl.h * 0.5);
          fCtx.lineTo(fl.w * 0.55, fl.h * 0.35);
          fCtx.lineTo(-fl.w * 0.35, fl.h * 0.5);
          fCtx.closePath();
          fCtx.fill();
          fCtx.stroke();
          fCtx.restore();
        }

        if (pointerPosRef.current.active) {
          const { x, y, isDown } = pointerPosRef.current;
          const r = isDown ? 52 : 42;
          fCtx.strokeStyle = 'rgba(14, 116, 144, 0.5)';
          fCtx.lineWidth = 1.5;
          fCtx.beginPath();
          fCtx.arc(x, y, r, 0, Math.PI * 2);
          fCtx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [onModeChange]);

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
    if (swapStateRef.current.active) return;

    const dx = x1 - x0;
    const dy = y1 - y0;
    const dist = Math.hypot(dx, dy);
    const angle = dist > 0.5 ? Math.atan2(dy, dx) : 0;

    const velocityBoost = Math.min(1.35, 1 + dist / 130);
    const baseRadius = 64 * radiusBoost * velocityBoost;

    const step = Math.max(12, baseRadius * 0.38);
    const steps = Math.max(1, Math.ceil(dist / step));
    const now = performance.now();

    for (let i = 0; i <= steps; i++) {
      const t = steps === 0 ? 1 : i / steps;
      trailNodesRef.current.push({
        x: x0 + dx * t,
        y: y0 + dy * t,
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

    if (trailNodesRef.current.length > 220) {
      trailNodesRef.current.splice(0, trailNodesRef.current.length - 220);
    }

    needsRenderRef.current = true;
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
    const pt = toCanvasCoords(e);
    pointerPosRef.current.x = pt.x;
    pointerPosRef.current.y = pt.y;
    pointerPosRef.current.active = true;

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
    }
  };

  return (
    <div className="relative flex w-full items-end justify-center select-none">
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrLeave}
        onPointerCancel={handlePointerUpOrLeave}
        onPointerLeave={handlePointerUpOrLeave}
        style={{ touchAction: 'none' }}
        className={`relative aspect-[3/4] h-[54vh] max-h-[780px] w-auto cursor-crosshair transition-opacity duration-500 sm:h-[66vh] lg:h-[85vh] ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <canvas
          ref={displayCanvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          aria-label="Interactive portrait of Leang Piseth that dissolves like paper every 15 seconds and responds to cursor hover."
          role="img"
          className="block h-full w-full object-contain object-bottom drop-shadow-[16px_10px_24px_rgba(15,23,42,0.16)]"
        />
        <canvas
          ref={fxCanvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom"
        />
      </div>
    </div>
  );
});

export default ScratchPortrait;
