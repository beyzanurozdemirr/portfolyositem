import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { prefersReducedMotion } from '../lib/scroll';

/*
 * 3D sahnenin tuvali: sayfanın arkasında sabit durur. Bölümler data-scene ile hangi biçimi istediğini söyler;
 * bir sonraki bölüm ekrana girdikçe biçimler arasında geçilir. Three.js ayrıca yüklenir, WebGL yoksa zemin kalır.
 */
const Stage = styled.div`
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;

  canvas { width: 100%; height: 100%; }

  /* Mor ve mavi ışık yansımaları */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(50% 55% at 88% 8%, rgba(118, 86, 232, 0.2), transparent 70%),
      radial-gradient(45% 50% at 5% 95%, rgba(91, 124, 255, 0.1), transparent 70%);
  }
`;

const Scene = ({ onReady }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        let cancelled = false;
        let cleanup = () => {};

        import('./createScene').then(({ createScene }) => {
            if (cancelled) return;
            const lite = window.matchMedia('(max-width: 960px), (pointer: coarse)').matches
                || (navigator.hardwareConcurrency ?? 8) <= 4;
            const scene = createScene(canvasRef.current, { lite, still: prefersReducedMotion() });
            const sections = [...document.querySelectorAll('[data-scene]')];
            const curtain = document.querySelector('[data-covers-scene]');

            const onScroll = () => {
                const height = window.innerHeight;
                let current = 0;
                sections.forEach((el, i) => {
                    if (el.getBoundingClientRect().top <= height * 0.15) current = i;
                });
                const next = sections[current + 1];
                const t = next ? (height * 0.95 - next.getBoundingClientRect().top) / (height * 0.8) : 0;
                scene.setSection(sections[current].dataset.scene, Math.min(1, Math.max(0, t)));

                // Proje sahneleri ekranı tamamen kapladığında arkada boşuna çizim yapılmaz
                const box = curtain?.getBoundingClientRect();
                scene.setRunning(!document.hidden && !(box && box.top <= 0 && box.bottom >= height));
            };
            const onPointer = (e) => {
                if (e.pointerType !== 'mouse') return;
                scene.setPointer((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2);
            };
            const onLeave = () => scene.setPointer(9, 9);
            const onResize = () => {
                scene.resize();
                onScroll();
            };

            onScroll();
            window.addEventListener('scroll', onScroll, { passive: true });
            window.addEventListener('pointermove', onPointer, { passive: true });
            document.documentElement.addEventListener('pointerleave', onLeave);
            window.addEventListener('resize', onResize);
            document.addEventListener('visibilitychange', onScroll);
            onReady();

            cleanup = () => {
                window.removeEventListener('scroll', onScroll);
                window.removeEventListener('pointermove', onPointer);
                document.documentElement.removeEventListener('pointerleave', onLeave);
                window.removeEventListener('resize', onResize);
                document.removeEventListener('visibilitychange', onScroll);
                scene.dispose();
            };
        }).catch(() => !cancelled && onReady()); // WebGL yoksa sayfa sahnesiz açılır

        return () => {
            cancelled = true;
            cleanup();
        };
    }, [onReady]);

    return <Stage aria-hidden="true"><canvas ref={canvasRef} /></Stage>;
};

export default Scene;
