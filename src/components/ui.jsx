import styled, { css } from 'styled-components';
import { motion } from 'framer-motion';

/* Sayfa genelinde paylaşılan temel parçalar */

export const Container = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 clamp(1.25rem, 4vw, 2.5rem);
`;

export const Section = styled.section`
  position: relative;
  padding: clamp(5rem, 11vw, 9rem) 0;
`;

export const SectionTitle = styled.h2`
  font-size: clamp(2.9rem, 6vw, 4.5rem);
  text-shadow: 0 0 18px rgba(123, 77, 255, 0.55), 0 0 42px rgba(47, 123, 255, 0.35);
`;

export const Lead = styled.p`
  max-width: 52ch;
  margin-top: 1rem;
  color: var(--muted);
  font-size: clamp(1rem, 1.3vw, 1.125rem);
`;

/* Cam panel: ince ışıklı kenar, arkası bulanık */
export const glass = css`
  background: rgba(15, 11, 36, 0.74);
  border: 1px solid var(--edge);
  border-radius: 16px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 30px 80px -40px rgba(91, 47, 224, 0.6);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
`;

/* İçi boş, ışıklı çizgiyle yazılan harfler */
export const outlineText = css`
  color: #0A0719; /* dolgu çizginin üstüne boyanır, harf içindeki ek yerleri görünmez */
  -webkit-text-stroke: max(2.5px, 0.03em) var(--accent);
  paint-order: stroke fill;
`;

const buttonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 48px;
  padding: 0.7rem 1.4rem;
  border: 1px solid transparent;
  border-radius: 12px;
  color: var(--text);
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  transition: transform 0.16s var(--ease), box-shadow 0.2s, background-color 0.16s, border-color 0.16s;

  svg { font-size: 1.15em; flex-shrink: 0; }

  @media (hover: hover) { &:hover { transform: translateY(-1px); } }
  &:active { transform: scale(0.98); }
`;

const primaryButton = css`
  ${buttonBase}
  color: #fff;
  background: linear-gradient(120deg, #6D3DFF 0%, #3A5CFF 70%, #2F63F5 100%);
  border-color: rgba(255, 255, 255, 0.14);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 6px 22px -8px rgba(109, 61, 255, 0.85);

  @media (hover: hover) {
    &:hover {
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 0 0 1px var(--edge-strong),
        0 10px 34px -6px rgba(109, 61, 255, 0.95);
    }
  }
`;

const secondaryButton = css`
  ${buttonBase}
  background: rgba(20, 15, 46, 0.72);
  border-color: rgba(164, 135, 255, 0.32);

  @media (hover: hover) {
    &:hover {
      background: rgba(43, 34, 86, 0.85);
      border-color: var(--edge-strong);
      box-shadow: 0 0 24px -8px rgba(123, 77, 255, 0.7);
    }
  }
`;

export const PrimaryLink = styled.a`${primaryButton}`;
export const PrimaryButton = styled.button`${primaryButton}`;
export const SecondaryLink = styled.a`${secondaryButton}`;

const offsets = { up: { y: 50 }, left: { x: -50 }, right: { x: 50 } };

/* Ekrana ilk girişte bir kez, verilen yönden gelir. Hareket azaltma tercihinde yalnızca opaklık değişir. */
export const Reveal = ({ from = 'up', delay = 0, children, ...props }) => (
    <motion.div
        initial={{ opacity: 0, ...offsets[from] }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        {...props}
    >
        {children}
    </motion.div>
);

export const external = { target: '_blank', rel: 'noopener noreferrer' };
