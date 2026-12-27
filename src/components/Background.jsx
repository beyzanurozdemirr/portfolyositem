import styled, { keyframes } from 'styled-components';

const drift = keyframes`
  from { transform: translate3d(0, 0, 0) scale(1); }
  to   { transform: translate3d(-5%, 6%, 0) scale(1.12); }
`;

/* Grafit zemin üzerinde çok yavaş hareket eden mor ışık */
const Wrap = styled.div`
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  background: var(--bg);
  pointer-events: none;

  &::before,
  &::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    animation: ${drift} 26s ease-in-out infinite alternate;
  }

  &::before {
    top: -35vmax;
    right: -18vmax;
    width: 85vmax;
    height: 85vmax;
    background: radial-gradient(closest-side, rgba(139, 92, 246, 0.24), rgba(139, 92, 246, 0.08) 50%, transparent);
  }

  &::after {
    bottom: -45vmax;
    left: -30vmax;
    width: 85vmax;
    height: 85vmax;
    background: radial-gradient(closest-side, rgba(75, 62, 130, 0.34), transparent);
    animation-direction: alternate-reverse;
  }
`;

const Background = () => <Wrap aria-hidden="true" />;

export default Background;
