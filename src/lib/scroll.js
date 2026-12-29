import { useEffect } from 'react';
import Lenis from 'lenis';

/* Akıcı kaydırma (Lenis). Hareket azaltma tercihinde tarayıcının kendi kaydırması kullanılır. */
let lenis = null;

export const prefersReducedMotion = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

/** Bir öğeye, id'ye ya da piksel konumuna kayar. */
export const scrollTo = (target, { immediate = false } = {}) => {
    const el = typeof target === 'string' ? document.getElementById(target) : target;
    if (el === null || el === undefined) return;
    const top = typeof el === 'number' ? el : el.getBoundingClientRect().top + window.scrollY;
    if (lenis) lenis.scrollTo(top, { immediate, duration: 1.4, force: true });
    else window.scrollTo(0, top);
};

export const useSmoothScroll = () => {
    useEffect(() => {
        if (!prefersReducedMotion() && 'ResizeObserver' in window) lenis = new Lenis({ autoRaf: true, lerp: 0.11 });

        const onClick = (e) => {
            const link = e.target.closest?.('a[href^="#"]');
            if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
            const id = link.getAttribute('href').slice(1);
            if (!document.getElementById(id)) return;
            e.preventDefault();
            window.history.pushState(null, '', `#${id}`);
            scrollTo(id);
        };
        const onPop = () => scrollTo(window.location.hash.slice(1) || 'home');

        document.addEventListener('click', onClick);
        window.addEventListener('popstate', onPop);
        return () => {
            document.removeEventListener('click', onClick);
            window.removeEventListener('popstate', onPop);
            lenis?.destroy();
            lenis = null;
        };
    }, []);
};
