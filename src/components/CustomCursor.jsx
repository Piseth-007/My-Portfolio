import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'scratch' | 'magnetic' | 'project'
  const [isPressed, setIsPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 520, damping: 34, mass: 0.25 });
  const springY = useSpring(cursorY, { stiffness: 520, damping: 34, mass: 0.25 });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;
    setEnabled(true);

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target;
      if (!(target instanceof Element)) return;

      if (target.closest('[data-cursor="scratch"]')) {
        setMode('scratch');
      } else if (target.closest('[data-cursor="project"]')) {
        setMode('project');
      } else if (
        target.closest('[data-cursor="magnetic"]') ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setMode('magnetic');
      } else {
        setMode('default');
      }
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  const size =
    mode === 'scratch'
      ? isPressed
        ? 64
        : 54
      : mode === 'project'
        ? 74
        : mode === 'magnetic'
          ? 34
          : 18;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
      }}
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden md:block"
    >
      <motion.div
        animate={{
          width: size,
          height: size,
          x: -size / 2,
          y: -size / 2,
          scale: isPressed && mode !== 'scratch' ? 0.86 : 1,
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        className={`flex items-center justify-center rounded-full transition-colors duration-200 ${
          mode === 'scratch'
            ? 'border border-[#00BCD4] bg-[#00BCD4]/12 shadow-[0_0_24px_rgba(0,188,212,0.35)] backdrop-blur-[1px]'
            : mode === 'project'
              ? 'border border-[#00BCD4] bg-[#101214]/92 text-[#F4F6F5]'
              : mode === 'magnetic'
                ? 'border border-[#00BCD4] bg-[#00BCD4]/10'
                : 'border border-[#101214]/35 bg-transparent'
        }`}
      >
        {mode === 'scratch' && (
          <span className="font-mono-tech text-[8px] font-semibold tracking-[0.14em] text-[#101214] uppercase">
            {isPressed ? 'GOLD' : 'SCRATCH'}
          </span>
        )}
        {mode === 'project' && (
          <span className="font-mono-tech text-[9px] font-medium tracking-[0.16em] text-[#00BCD4] uppercase">
            OPEN ↗
          </span>
        )}
        {mode === 'default' && (
          <span className="h-1 w-1 rounded-full bg-[#00BCD4]" />
        )}
      </motion.div>
    </motion.div>
  );
}
