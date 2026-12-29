import React, { useRef } from 'react';
import styled from 'styled-components';

/* Fareyle hafifçe eğilen kart; imleci izleyen bir ışık taşır. Dokunmatik ekranda durağandır. */
const Wrap = styled.div`
  position: relative;
  height: 100%;
  border-radius: 16px;
  transform: perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform 0.3s ease-out;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 2;
    border-radius: inherit;
    pointer-events: none;
    opacity: 0;
    background: radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(164, 135, 255, 0.16), transparent 60%);
    transition: opacity 0.3s;
  }

  @media (hover: hover) { &:hover::after { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { transform: none; }
`;

const Tilt = ({ children, max = 6 }) => {
    const ref = useRef(null);
    const set = (values) => Object.entries(values).forEach(([key, value]) => ref.current.style.setProperty(key, value));

    const onMove = (e) => {
        if (e.pointerType !== 'mouse') return;
        const box = ref.current.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width;
        const y = (e.clientY - box.top) / box.height;
        set({ '--rx': `${(0.5 - y) * max}deg`, '--ry': `${(x - 0.5) * max}deg`, '--mx': `${x * 100}%`, '--my': `${y * 100}%` });
    };

    return (
        <Wrap ref={ref} onPointerMove={onMove} onPointerLeave={() => set({ '--rx': '0deg', '--ry': '0deg' })}>
            {children}
        </Wrap>
    );
};

export default Tilt;
