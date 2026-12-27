import { createGlobalStyle } from 'styled-components';

// Sitenin bütün renkleri burada. Paleti değiştirmek için yalnızca bu bloğu düzenle.
const GlobalStyle = createGlobalStyle`
  :root {
    --bg: #15151D;
    --bg-soft: #252238;
    --accent: #8B5CF6;
    --accent-deep: #6D3BE3;
    --accent-soft: #C4B5FD;
    --text: #F8FAFC;
    --muted: #A1A1AA;
    --line: #373248;

    --glass: rgba(37, 34, 56, 0.55);
    --shadow: 0 24px 60px -28px rgba(5, 3, 18, 0.85);
    --glow: 0 24px 70px -30px rgba(139, 92, 246, 0.6);
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
    --nav-height: 72px;
  }

  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: var(--nav-height);
    -webkit-text-size-adjust: 100%;
  }

  body {
    font-family: 'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
    font-size: 1rem;
    line-height: 1.65;
    color: var(--text);
    background: var(--bg);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    scrollbar-color: var(--line) var(--bg);
  }

  h1, h2, h3 {
    line-height: 1.12;
    letter-spacing: -0.03em;
    text-wrap: balance;
  }

  a { color: inherit; text-decoration: none; }
  button, input, textarea { font: inherit; color: inherit; }
  button { cursor: pointer; background: none; border: 0; }
  img, svg { display: block; max-width: 100%; }
  ul { list-style: none; }

  ::selection { background: var(--accent); color: var(--text); }

  :focus-visible {
    outline: 2px solid var(--accent-soft);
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
