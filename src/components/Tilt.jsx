import React, { useRef } from 'react';
import styled from 'styled-components';

/*
 * Fareyle eğilen yüzey. İçindeki öğeler translateZ ile farklı derinliklere yerleşebilir,
 * --mx ve --my imlecin yerini verir. Dokunmatik ekranda durağandır.
 */
const Surface = styled.div`
  height: 100%;
  transform: perspective(1200px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transform-style: preserve-3d;
  transition: transform 0.45s var(--ease);

  @media (prefers-reduced-motion: reduce) { transform: none; }
`;

const Tilt = ({ children, max = 8, ...props }) => {
    const ref = useRef(null);
    const set = (values) => Object.entries(values).forEach(([key, value]) => ref.current.style.setProperty(key, value));

    const onMove = (e) => {
        if (e.pointerType !== 'mouse') return;
        const box = ref.current.parentElement.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width;
        const y = (e.clientY - box.top) / box.height;
        set({ '--rx': `${(0.5 - y) * max}deg`, '--ry': `${(x - 0.5) * max}deg`, '--mx': `${x * 100}%`, '--my': `${y * 100}%` });
    };

    return (
        <Surface ref={ref} onPointerMove={onMove} onPointerLeave={() => set({ '--rx': '0deg', '--ry': '0deg' })} {...props}>
            {children}
        </Surface>
    );
};

export default Tilt;
