import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

/*
 * 3D evrenin tuvali: sayfanın arkasında sabit durur, kaydırmayı ve fareyi sahneye iletir.
 * Three.js sayfa açıldıktan sonra ayrıca yüklenir. WebGL yoksa yalnızca CSS zemini görünür.
 */
const Sky = styled.div`
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(45% 35% at 85% 0%, rgba(47, 123, 255, 0.16), transparent 70%),
    radial-gradient(50% 40% at 5% 10%, rgba(123, 77, 255, 0.2), transparent 70%),
    var(--bg);

  canvas {
    width: 100%;
    height: 100%;
    opacity: ${({ $ready }) => ($ready ? 1 : 0)};
    transition: opacity 1s;
  }
`;

const Universe = () => {
    const canvasRef = useRef(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        let cancelled = false;
        let cleanup = () => {};

        import('./scene').then(({ createUniverse }) => {
            if (cancelled) return;
            const matches = (query) => window.matchMedia(query).matches;
            const universe = createUniverse(canvasRef.current, {
                still: matches('(prefers-reduced-motion: reduce)'),
                lite: matches('(max-width: 820px), (pointer: coarse)') || (navigator.hardwareConcurrency ?? 8) <= 4,
            });

            const onScroll = () => {
                const max = document.documentElement.scrollHeight - window.innerHeight;
                universe.setProgress(max > 0 ? window.scrollY / max : 0);
            };
            const onPointer = (e) => {
                if (e.pointerType !== 'mouse') return;
                universe.setPointer((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2);
            };
            const onResize = () => {
                universe.resize();
                onScroll();
            };
            const onVisibility = () => (document.hidden ? universe.stop() : universe.start());

            onScroll();
            window.addEventListener('scroll', onScroll, { passive: true });
            window.addEventListener('pointermove', onPointer, { passive: true });
            window.addEventListener('resize', onResize);
            document.addEventListener('visibilitychange', onVisibility);
            setReady(true);

            cleanup = () => {
                window.removeEventListener('scroll', onScroll);
                window.removeEventListener('pointermove', onPointer);
                window.removeEventListener('resize', onResize);
                document.removeEventListener('visibilitychange', onVisibility);
                universe.dispose();
            };
        }).catch(() => {}); // WebGL yoksa CSS zemini yeterli

        return () => {
            cancelled = true;
            cleanup();
        };
    }, []);

    return <Sky $ready={ready} aria-hidden="true"><canvas ref={canvasRef} /></Sky>;
};

export default Universe;
