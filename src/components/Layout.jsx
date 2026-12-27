import React, { useEffect, useState } from 'react';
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

const Layout = () => {
    const [showAllProjects, setShowAllProjects] = useState(false);
    const [target, setTarget] = useState(null);

    // Ağdan seçilen proje gizliyse önce listeyi açar, sonra karta gider
    const selectProject = (id) => {
        setShowAllProjects(true);
        setTarget({ id });
    };

    useEffect(() => {
        if (!target) return;
        scrollToId(target.id);
        document.getElementById(target.id)?.focus({ preventScroll: true });
    }, [target]);

    // Sayfa #projects gibi bir bağlantıyla açıldığında ilgili bölüme gider
    useEffect(() => {
        const id = window.location.hash.slice(1);
        if (id) scrollToId(id);
    }, []);

    const toggleProjects = () => {
        if (showAllProjects) scrollToId('projects');
        setShowAllProjects(!showAllProjects);
    };

    return (
        <>
            <Background />
            <Navigation />
            <main>
                <Home onSelectProject={selectProject} />
                <About />
                <Skills />
                <Projects showAll={showAllProjects} onToggle={toggleProjects} />
                <Contact />
            </main>
            <Footer>
                <Container>© {new Date().getFullYear()} {profile.name}</Container>
            </Footer>
        </>
    );
};

export default Layout;
