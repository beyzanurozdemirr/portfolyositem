import React, { useRef } from 'react';
import styled, { css } from 'styled-components';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

/* Sayfa genelinde paylaşılan parçalar */

export const ease = [0.22, 1, 0.36, 1];
export const external = { target: '_blank', rel: 'noopener noreferrer' };

export const Container = styled.div`
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  padding: 0 clamp(1.25rem, 4.5vw, 4rem);
`;

export const Section = styled.section`
  position: relative;
  padding: clamp(6rem, 14vw, 12rem) 0;
`;

export const glass = css`
  background: rgba(36, 35, 45, 0.66);
  border: 1px solid var(--edge);
  border-radius: 20px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 40px 80px -50px rgba(0, 0, 0, 0.9);
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
`;

/* ---------- Düğmeler ---------- */

const buttonBase = css`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  min-height: 54px;
  padding: 0.8rem 1.6rem;
  overflow: hidden;
  border: 1px solid transparent;
  border-radius: 999px;
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
  transition: box-shadow 0.35s, background-color 0.25s, border-color 0.25s;

  svg { flex-shrink: 0; font-size: 1.1em; }
`;

export const primaryButton = css`
  ${buttonBase}
  color: #fff;
  background: linear-gradient(110deg, #6A48E0, var(--violet) 55%, #5666EE);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 14px 40px -16px var(--violet);

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(105deg, transparent 35%, rgba(255, 255, 255, 0.35) 50%, transparent 65%);
    transform: translateX(-100%);
  }

  @media (hover: hover) {
    &:hover { box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 20px 56px -14px var(--accent); }
    &:hover::after { transform: translateX(100%); transition: transform 0.8s var(--ease); }
  }
`;

export const secondaryButton = css`
  ${buttonBase}
  background: rgba(36, 35, 45, 0.72);
  border-color: rgba(167, 139, 250, 0.3);

  @media (hover: hover) {
    &:hover { border-color: var(--accent); background: rgba(118, 86, 232, 0.28); }
  }
`;

export const PrimaryLink = styled.a`${primaryButton}`;
export const PrimaryButton = styled.button`${primaryButton}`;
export const SecondaryLink = styled.a`${secondaryButton}`;

export const IconLink = styled.a`
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  border: 1px solid rgba(167, 139, 250, 0.3);
  border-radius: 50%;
  background: rgba(36, 35, 45, 0.72);
  font-size: 1.25rem;
  transition: border-color 0.25s, background-color 0.25s, color 0.25s;

  &:hover { border-color: var(--accent); background: rgba(118, 86, 232, 0.28); }
`;

/* İmleç yaklaşınca içeriğini hafifçe kendine çeken sarmalayıcı */
export const Magnetic = ({ children, strength = 0.28 }) => {
    const reducedMotion = useReducedMotion();
    const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
    const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });

    const onMove = (e) => {
        if (reducedMotion || e.pointerType !== 'mouse') return;
        const box = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - box.left - box.width / 2) * strength);
        y.set((e.clientY - box.top - box.height / 2) * strength);
    };
    const reset = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.span style={{ display: 'inline-flex', x, y }} onPointerMove={onMove} onPointerLeave={reset}>
            {children}
        </motion.span>
    );
};

/* ---------- Girişler ---------- */

const entrances = {
    up: { y: 70, rotateX: 14 },
    left: { x: -80, rotateY: 12 },
    right: { x: 80, rotateY: -12 },
    zoom: { scale: 0.86 },
};

/* Ekrana ilk girişte bir kez, derinlikle birlikte gelir. */
export const Reveal = ({ from = 'up', delay = 0, children, ...props }) => (
    <motion.div
        initial={{ opacity: 0, filter: 'blur(10px)', transformPerspective: 1100, ...entrances[from] }}
        whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1, delay, ease }}
        {...props}
    >
        {children}
    </motion.div>
);

const Mask = styled.span`
  display: inline-block;
  overflow: hidden;
  /* Ü, Ş, ğ gibi harflerin noktası ve kuyruğu kesilmesin */
  padding: 0.18em 0.06em 0.22em 0;
  margin: -0.18em -0.06em -0.22em 0;
  vertical-align: top;
`;

/* Kelimeleri maskenin altından sırayla yükselen başlık */
export const RisingText = ({ text, level = 2, delay = 0, className, ...props }) => {
    const Tag = motion[`h${level}`];
    return (
        <Tag
            className={className}
            aria-label={text}
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ staggerChildren: 0.08, delayChildren: delay }}
            {...props}
        >
            {text.split(' ').map((word, i) => (
                // Kelimeler tekrar edebildiği için sıra numarası anahtarın parçası
                <React.Fragment key={`${word}${i}`}>
                    <Mask aria-hidden="true">
                        <motion.span
                            style={{ display: 'inline-block' }}
                            variants={{ hidden: { y: '160%', rotate: 5 }, shown: { y: 0, rotate: 0 } }}
                            transition={{ duration: 0.95, ease }}
                        >
                            {word}
                        </motion.span>
                    </Mask>
                    {' '}
                </React.Fragment>
            ))}
        </Tag>
    );
};

export const SectionTitle = styled(RisingText)`
  font-size: clamp(2.3rem, 6.4vw, 5.6rem);
`;

const Word = ({ children, progress, range, still }) => {
    const opacity = useTransform(progress, range, [0.16, 1]);
    return <motion.span style={still ? undefined : { opacity }}>{children} </motion.span>;
};

/* Kaydırdıkça kelime kelime aydınlanan metin */
export const ScrollText = ({ children: text, className }) => {
    const ref = useRef(null);
    const reducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] });
    const words = text.split(' ');
    return (
        <p ref={ref} className={className}>
            {words.map((word, i) => (
                <Word
                    key={`${word}${i}`}
                    progress={scrollYProgress}
                    range={[i / words.length, Math.min(1, (i + 2) / words.length)]}
                    still={reducedMotion}
                >
                    {word}
                </Word>
            ))}
        </p>
    );
};
