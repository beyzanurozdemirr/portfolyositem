import React, { useEffect } from 'react';
import styled from 'styled-components';
import Universe from './universe/Universe';
import Navigation from './Navigation';
import { Container } from './ui';
import Home from '../pages/Home';
import About from '../pages/About';
import Skills from '../pages/Skills';
import Projects from '../pages/Projects';
import Contact from '../pages/Contact';
import { profile } from '../data/profile';

const Footer = styled.footer`
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  background: rgba(7, 5, 20, 0.6);
  padding: 1.75rem 0;
  color: var(--muted);
  font-size: 0.9rem;
`;

// Yandan gelen bölümler sayfayı yatay taşırmasın
const Main = styled.main`
  overflow-x: clip;
`;

const scrollToId = (id) => document.getElementById(id)?.scrollIntoView();

const selectProject = (id) => {
    scrollToId(id);
    document.getElementById(id)?.focus({ preventScroll: true });
};

const Layout = () => {
    // Sayfa #projects gibi bir bağlantıyla açıldığında ilgili bölüme gider
    useEffect(() => {
        const id = window.location.hash.slice(1);
        if (id) scrollToId(id);
    }, []);

    return (
        <>
            <Universe />
            <Navigation />
            <Main>
                <Home />
                <Projects />
                <Skills onSelectProject={selectProject} />
                <About />
                <Contact />
            </Main>
            <Footer>
                <Container>© {new Date().getFullYear()} {profile.name}</Container>
            </Footer>
        </>
    );
};

export default Layout;
