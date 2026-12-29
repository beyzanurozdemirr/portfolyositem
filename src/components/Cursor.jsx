import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/* İmleci izleyen halka: tıklanabilir öğelerin üzerinde büyür. Gerçek imleç görünür kalır. */
const Ring = styled(motion.div)`
  position: fixed;
  top: -18px;
  left: -18px;
  z-index: 250;
  width: 36px;
  height: 36px;
  border: 1.5px solid var(--accent);
  border-radius: 50%;
  pointer-events: none;

  @media not all and (hover: hover) and (pointer: fine) { display: none; }
`;

const Cursor = () => {
    const reducedMotion = useReducedMotion();
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const spring = { stiffness: 420, damping: 32, mass: 0.5 };
    const smoothX = useSpring(x, spring);
    const smoothY = useSpring(y, spring);
    const [mode, setMode] = useState('hidden');

    useEffect(() => {
        const onMove = (e) => {
            if (e.pointerType !== 'mouse') return;
            x.set(e.clientX);
            y.set(e.clientY);
            const interactive = e.target.closest?.('a, button');
            setMode(e.target.closest?.('input, textarea') ? 'hidden' : interactive ? 'active' : 'idle');
        };
        const onLeave = () => setMode('hidden');
        window.addEventListener('pointermove', onMove, { passive: true });
        document.documentElement.addEventListener('pointerleave', onLeave);
        return () => {
            window.removeEventListener('pointermove', onMove);
            document.documentElement.removeEventListener('pointerleave', onLeave);
        };
    }, [x, y]);

    if (reducedMotion) return null;
    return (
        <Ring
            aria-hidden="true"
            style={{ x: smoothX, y: smoothY }}
            animate={{
                scale: { hidden: 0, idle: 1, active: 1.7 }[mode],
                opacity: mode === 'hidden' ? 0 : 0.8,
                backgroundColor: mode === 'active' ? 'rgba(118, 86, 232, 0.25)' : 'rgba(118, 86, 232, 0)',
            }}
            transition={{ duration: 0.25 }}
        />
    );
};

export default Cursor;
