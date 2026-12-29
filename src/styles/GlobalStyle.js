import { createGlobalStyle } from 'styled-components';

const grain = encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .5 0"/></filter><rect width="180" height="180" filter="url(#n)"/></svg>',
);

// Sitenin ortak renkleri burada. Projelere özel renkler data/projects.js içinde.
const GlobalStyle = createGlobalStyle`
  :root {
    --bg: #111116;
    --surface: #191922;
    --card: #24232D;
    --violet: #7656E8;
    --accent: #A78BFA;
    --blue: #5B7CFF;
    --sky: #8FA8FF;
    --text: #F5F3FA;
    --muted: #AAA6B8;

    --edge: rgba(167, 139, 250, 0.16);
    --edge-strong: rgba(167, 139, 250, 0.55);
    --display: 'Unbounded', 'Manrope', system-ui, sans-serif;
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
    --nav-height: 72px;
  }

  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    color-scheme: dark;
    background: var(--bg);
    scroll-padding-top: var(--nav-height);
    -webkit-text-size-adjust: 100%;
  }

  body {
    font-family: 'Manrope', system-ui, -apple-system, 'Segoe UI', sans-serif;
    font-size: 1.0625rem;
    line-height: 1.65;
    color: var(--text);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    scrollbar-color: #3A3848 var(--bg);
  }

  /* Hafif film dokusu: renk geçişlerindeki bantlaşmayı da gizler */
  body::after {
    content: '';
    position: fixed;
    inset: 0;
    z-index: 200;
    pointer-events: none;
    opacity: 0.055;
    background: url("data:image/svg+xml,${grain}");
  }

  h1, h2, h3 {
    font-family: var(--display);
    font-weight: 600;
    line-height: 1.12;
    letter-spacing: -0.035em;
    text-wrap: balance;
  }

  a { color: inherit; text-decoration: none; }
  button, input, textarea { font: inherit; color: inherit; }
  button { cursor: pointer; background: none; border: 0; }
  img, svg { display: block; max-width: 100%; }
  ul, ol { list-style: none; }

  ::selection { background: var(--violet); color: #fff; }

  :focus-visible {
    outline: 2px solid var(--sky);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation: none !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export default GlobalStyle;
