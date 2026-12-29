import React, { useCallback, useEffect, useState } from 'react';
import styled from 'styled-components';
import Cursor from './Cursor';
import Loader from './Loader';
import Navigation from './Navigation';
import { Container } from './ui';
import Scene from '../scene/Scene';
import Home from '../sections/Home';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Projects, { goToProject } from '../sections/Projects';
import Timeline from '../sections/Timeline';
import Contact from '../sections/Contact';
import { scrollTo, useSmoothScroll } from '../lib/scroll';
import { profile } from '../data/profile';

// Yandan gelen öğeler sayfayı yatay taşırmasın (clip, yapışkan sahneleri bozmaz)
const Main = styled.main`
  overflow-x: clip;
`;

const Footer = styled.footer`
  position: relative;
  padding: 1.75rem 0;
  border-top: 1px solid var(--edge);
  color: var(--muted);
  font-size: 0.95rem;
`;

const Layout = () => {
    const [ready, setReady] = useState(false);
    const markReady = useCallback(() => setReady(true), []);
    useSmoothScroll();

    // Sayfa #projects ya da #staj-yonetim gibi bir bağlantıyla açıldığında oraya gider
    useEffect(() => {
        const id = window.location.hash.slice(1);
        if (!id) return;
        if (document.getElementById(id)?.dataset.project) goToProject(id);
        else scrollTo(id, { immediate: true });
    }, []);

    return (
        <>
            <Loader done={ready} onTimeout={markReady} />
            <Scene onReady={markReady} />
            <Navigation />
            <Main>
                <Home ready={ready} />
                <About />
                <Skills onSelectProject={goToProject} />
                <Projects />
                <Timeline />
                <Contact />
            </Main>
            <Footer>
                <Container>© {new Date().getFullYear()} {profile.name}</Container>
            </Footer>
            <Cursor />
        </>
    );
};

export default Layout;
