import React, { useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/profile';
import { ease } from './ui';

const MAX_WAIT = 2200; // yavaş bağlantıda bile sayfa bu süreden fazla bekletilmez

const Curtain = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 300;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 1.5rem;
  background: var(--bg);
  font-family: var(--display);
  font-weight: 500;
`;

const gather = keyframes`
  0%, 100% { transform: translate(var(--x), var(--y)) rotate(90deg); background: #3A3750; }
  45%, 60% { transform: none; background: var(--accent); }
`;

const Blocks = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 14px);
  gap: 5px;

  i {
    width: 14px;
    height: 14px;
    border-radius: 3px;
    background: #3A3750;
    animation: ${gather} 1.5s var(--ease) infinite;
  }
`;

const Loader = ({ done, onTimeout }) => {
    useEffect(() => {
        const timer = setTimeout(onTimeout, MAX_WAIT);
        return () => clearTimeout(timer);
    }, [onTimeout]);

    return (
        <AnimatePresence>
            {!done && (
                <Curtain role="status" aria-label="Yükleniyor" exit={{ opacity: 0, transition: { duration: 0.6, ease } }}>
                    <Blocks aria-hidden="true">
                        {Array.from({ length: 9 }, (_, i) => (
                            <i
                                key={i}
                                style={{ '--x': `${((i % 3) - 1) * 26}px`, '--y': `${(Math.floor(i / 3) - 1) * 26}px`, animationDelay: `${i * 0.04}s` }}
                            />
                        ))}
                    </Blocks>
                    {profile.name}
                </Curtain>
            )}
        </AnimatePresence>
    );
};

export default Loader;
