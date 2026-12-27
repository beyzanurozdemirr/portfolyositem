import React, { useEffect } from 'react';
import styled from 'styled-components';
import Background from './Background';
import Navigation from './Navigation';
import { Container } from './ui';
import Home from '../pages/Home';
import About from '../pages/About';
import Skills from '../pages/Skills';
import Projects from '../pages/Projects';
import Contact from '../pages/Contact';
import { profile } from '../data/profile';

const Footer = styled.footer`
  border-top: 1px solid var(--line);
  padding: 1.75rem 0;
  color: var(--muted);
  font-size: 0.9rem;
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
            <Background />
            <Navigation />
            <main>
                <Home onSelectProject={selectProject} />
                <Projects />
                <Skills />
                <About />
                <Contact />
            </main>
            <Footer>
                <Container>© {new Date().getFullYear()} {profile.name}</Container>
            </Footer>
        </>
    );
};

export default Layout;
