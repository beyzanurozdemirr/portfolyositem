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
  padding: clamp(4rem, 8vw, 6.5rem) 0;
`;

export const SectionTitle = styled.h2`
  font-size: clamp(2.1rem, 4.6vw, 3.4rem);
  font-weight: 800;
`;

export const Lead = styled.p`
  max-width: 58ch;
  margin-top: 1rem;
  color: var(--muted);
  font-size: clamp(1rem, 1.3vw, 1.125rem);
`;

export const glass = css`
  background: var(--glass);
  border: 1px solid var(--line);
  border-radius: 20px;
  box-shadow: var(--shadow), inset 0 1px 0 rgba(248, 250, 252, 0.05);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
`;

export const glassHover = css`
  transition: border-color 0.35s var(--ease), box-shadow 0.35s var(--ease), transform 0.35s var(--ease);

  @media (hover: hover) {
    &:hover {
      border-color: rgba(139, 92, 246, 0.75);
      box-shadow: var(--glow), inset 0 1px 0 rgba(248, 250, 252, 0.07);
      transform: translateY(-4px);
    }
  }
`;

const buttonBase = css`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 48px;
  padding: 0.7rem 1.35rem;
  border-radius: 12px;
  font-size: 0.975rem;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  transition: transform 0.25s var(--ease), box-shadow 0.35s var(--ease), border-color 0.25s,
    background-color 0.25s, filter 0.25s;

  svg { font-size: 1.15em; flex-shrink: 0; }
  &:active { transform: scale(0.98); }
`;

export const primaryButton = css`
  ${buttonBase}
  overflow: hidden;
  color: var(--text);
  background: linear-gradient(135deg, var(--accent) -20%, var(--accent-deep) 60%);
  box-shadow: 0 12px 32px -14px rgba(139, 92, 246, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.22);

  /* Üzerine gelince soldan sağa geçen hafif parlama */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(105deg, transparent 35%, rgba(248, 250, 252, 0.28) 50%, transparent 65%);
    transform: translateX(-100%);
  }

  @media (hover: hover) {
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 18px 44px -14px var(--accent), inset 0 1px 0 rgba(255, 255, 255, 0.28);
    }
    &:hover::after { transform: translateX(100%); transition: transform 0.7s var(--ease); }
  }

  &:disabled { filter: saturate(0.4) brightness(0.8); cursor: not-allowed; }
`;

export const secondaryButton = css`
  ${buttonBase}
  color: var(--text);
  background: rgba(37, 34, 56, 0.5);
  border: 1px solid var(--line);

  svg { color: var(--accent-soft); }

  @media (hover: hover) {
    &:hover {
      transform: translateY(-2px);
      border-color: var(--accent);
      background: rgba(139, 92, 246, 0.14);
    }
  }
`;

export const PrimaryLink = styled.a`${primaryButton}`;
export const PrimaryButton = styled.button`${primaryButton}`;
export const SecondaryLink = styled.a`${secondaryButton}`;
export const SecondaryButton = styled.button`${secondaryButton}`;

/* Ekrana ilk girişte bir kez görünür. Hareket azaltma tercihinde yalnızca opaklık değişir. */
export const Reveal = ({ delay = 0, children, ...props }) => (
    <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
        {...props}
    >
        {children}
    </motion.div>
);

export const external = { target: '_blank', rel: 'noopener noreferrer' };
