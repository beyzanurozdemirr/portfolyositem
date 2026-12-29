import { createGlobalStyle } from 'styled-components';

// Sitenin bütün renkleri burada. Paleti değiştirmek için yalnızca bu bloğu düzenle.
const GlobalStyle = createGlobalStyle`
  :root {
    --bg: #070514;
    --surface: #0F0B24;
    --raised: #19133A;
    --line: #2B2256;
    --text: #F1EEFF;
    --muted: #A59FCF;
    --accent: #A487FF;
    --neon: #7B4DFF;
    --blue: #2F7BFF;
    --sky: #4CC2FF;

    --edge: rgba(164, 135, 255, 0.2);
    --edge-strong: rgba(164, 135, 255, 0.55);
    --display: 'Saira', 'Rubik', system-ui, sans-serif;
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
    --nav-height: 68px;
  }

  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    color-scheme: dark;
    background: var(--bg);
    scroll-behavior: smooth;
    scroll-padding-top: var(--nav-height);
    -webkit-text-size-adjust: 100%;
  }

  body {
    font-family: 'Rubik', system-ui, -apple-system, 'Segoe UI', sans-serif;
    font-size: 1rem;
    line-height: 1.65;
    color: var(--text);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    scrollbar-color: var(--line) var(--bg);
  }

  h1, h2, h3 {
    font-family: var(--display);
    font-weight: 700;
    font-stretch: 88%;
    line-height: 1.05;
    letter-spacing: -0.005em;
    text-wrap: balance;
  }

  a { color: inherit; text-decoration: none; }
  button, input, textarea { font: inherit; color: inherit; }
  button { cursor: pointer; background: none; border: 0; }
  img, svg { display: block; max-width: 100%; }
  ul { list-style: none; }

  ::selection { background: var(--neon); color: #fff; }

  :focus-visible {
    outline: 2px solid var(--sky);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }

    *, *::before, *::after {
      animation: none !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export default GlobalStyle;
