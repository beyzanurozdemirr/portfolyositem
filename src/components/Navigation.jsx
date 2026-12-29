import React, { useEffect, useRef, useState } from 'react';
import styled, { css } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { profile, sections } from '../data/profile';
import { useScrollState } from '../lib/useScrollState';

const MOBILE = '1080px';
const sectionIds = sections.map(({ id }) => id);

const Header = styled.header`
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  border-bottom: 1px solid transparent;
  transition: background-color 0.35s, border-color 0.35s;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    opacity: 0;
    background: rgba(17, 17, 22, 0.78);
    -webkit-backdrop-filter: blur(16px) saturate(140%);
    backdrop-filter: blur(16px) saturate(140%);
    transition: opacity 0.35s;
  }

  ${({ $solid }) => $solid && css`
    border-color: rgba(255, 255, 255, 0.07);
    &::before { opacity: 1; }
  `}
`;

const Bar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  max-width: 1320px;
  height: var(--nav-height);
  margin: 0 auto;
  padding: 0 clamp(1.25rem, 4.5vw, 4rem);
`;

const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  border-radius: 10px;
  font-family: var(--display);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.04em;
  white-space: nowrap;

  img {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    object-fit: cover;
    box-shadow: 0 0 0 1px var(--bg), 0 0 0 2.5px var(--accent);
  }
`;

const DesktopLinks = styled.ul`
  display: flex;
  gap: 0.25rem;

  @media (max-width: ${MOBILE}) { display: none; }
`;

const Link = styled.a`
  position: relative;
  display: block;
  padding: 0.5rem 0.9rem;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 500;
  color: ${({ $active }) => ($active ? 'var(--text)' : 'var(--muted)')};
  transition: color 0.25s;

  &:hover { color: var(--text); }
`;

const ActiveLine = styled(motion.span)`
  position: absolute;
  left: 0.9rem;
  right: 0.9rem;
  bottom: 0;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, var(--accent), var(--sky));
`;

const MenuButton = styled.button`
  display: none;
  position: relative;
  width: 44px;
  height: 44px;
  margin-right: -10px;
  border-radius: 10px;

  span {
    position: absolute;
    left: 11px;
    right: 11px;
    top: 21px;
    height: 2px;
    border-radius: 2px;
    background: var(--text);
    transition: transform 0.35s var(--ease);
  }
  span:first-child { transform: ${({ $open }) => ($open ? 'rotate(45deg)' : 'translateY(-4px)')}; }
  span:last-child { transform: ${({ $open }) => ($open ? 'rotate(-45deg)' : 'translateY(4px)')}; }

  @media (max-width: ${MOBILE}) { display: block; }
`;

const MobileMenu = styled(motion.div)`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  max-height: calc(100vh - var(--nav-height));
  overflow-y: auto;
  border-bottom: 1px solid var(--line);
  background: rgba(17, 17, 22, 0.98);

  @media (min-width: 1081px) { display: none; }

  ul { padding: 0.75rem clamp(1.25rem, 4.5vw, 4rem) 1.5rem; }

  a {
    padding: 0.8rem 0;
    font-size: 1.25rem;
    font-weight: 600;
  }
`;

const Navigation = () => {
    const [open, setOpen] = useState(false);
    const { active, scrolled } = useScrollState(sectionIds);
    const headerRef = useRef(null);
    const buttonRef = useRef(null);

    useEffect(() => {
        if (!open) return undefined;
        const onKey = (e) => {
            if (e.key === 'Escape') {
                setOpen(false);
                buttonRef.current?.focus();
            }
        };
        const onPointer = (e) => {
            if (!headerRef.current?.contains(e.target)) setOpen(false);
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onPointer);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onPointer);
        };
    }, [open]);

    const renderLinks = (mobile) =>
        sections.map(({ id, label }) => (
            <li key={id}>
                <Link
                    href={`#${id}`}
                    $active={active === id}
                    aria-current={active === id ? 'true' : undefined}
                    onClick={() => setOpen(false)}
                >
                    {label}
                    {!mobile && active === id && (
                        <ActiveLine layoutId="active-section" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
                    )}
                </Link>
            </li>
        ));

    return (
        <Header $solid={scrolled || open} ref={headerRef}>
            <Bar as="nav" aria-label="Ana menü">
                <Brand href="#home" onClick={() => setOpen(false)}>
                    <img src={`${process.env.PUBLIC_URL}/avatar-small.jpg`} alt="" />
                    {profile.name}
                </Brand>
                <DesktopLinks>{renderLinks(false)}</DesktopLinks>
                <MenuButton
                    ref={buttonRef}
                    type="button"
                    $open={open}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
                    onClick={() => setOpen((value) => !value)}
                >
                    <span />
                    <span />
                </MenuButton>
            </Bar>
            <AnimatePresence initial={false}>
                {open && (
                    // height: 'auto' kullanma: Framer Motion ölçerken bölüme kaymayı iptal ediyor
                    <MobileMenu
                        id="mobile-menu"
                        initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
                        animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
                        exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <ul>{renderLinks(true)}</ul>
                    </MobileMenu>
                )}
            </AnimatePresence>
        </Header>
    );
};

export default Navigation;
