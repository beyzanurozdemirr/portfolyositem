import { useEffect, useState } from 'react';

/** Ekranda okunmakta olan bölümün id'sini ve sayfanın kaydırılıp kaydırılmadığını döndürür. */
export const useScrollState = (ids) => {
    const [state, setState] = useState({ active: ids[0], scrolled: false });

    useEffect(() => {
        let frame = 0;

        const read = () => {
            frame = 0;
            const { innerHeight, scrollY } = window;
            const atBottom = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
            let active = ids[0];
            ids.forEach((id) => {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) active = id;
            });
            if (atBottom) active = ids[ids.length - 1];
            const scrolled = scrollY > 12;
            setState((prev) => (prev.active === active && prev.scrolled === scrolled ? prev : { active, scrolled }));
        };

        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(read);
        };

        read();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [ids]);

    return state;
};
