import React, { useRef } from 'react';
import styled from 'styled-components';
import { useScroll } from 'framer-motion';
import ProjectPanel, { STACK_QUERY } from '../components/ProjectPanel';
import { Container, SectionTitle } from '../components/ui';
import { projects } from '../data/projects';
import { scrollTo } from '../lib/scroll';

const Intro = styled.div`
  display: grid;
  align-items: center;
  min-height: 92vh;
  padding-bottom: 22vh;

  h2 { font-size: clamp(3rem, 11vw, 10rem); }
`;

/* Sahneler geri çekilirken kenarlarda görünen koyu zemin */
const Stack = styled.div`
  background: linear-gradient(transparent, #0B0B0F 60vh);
`;

/* Üst üste binen sahnelerde öğenin ekrandaki yeri yanıltıcıdır; konum sıradan hesaplanır */
export const goToProject = (id) => {
    const panel = document.getElementById(id);
    if (!panel) return;
    const stacked = window.matchMedia(STACK_QUERY).matches;
    const stackTop = panel.parentElement.getBoundingClientRect().top + window.scrollY;
    scrollTo(stacked ? stackTop + Number(panel.dataset.project) * panel.offsetHeight : panel);
    panel.focus({ preventScroll: true });
};

const Projects = () => {
    const stackRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] });

    return (
        <section id="projects" data-scene="projects">
            <Intro><Container><SectionTitle text="Projeler" /></Container></Intro>
            <Stack ref={stackRef} data-covers-scene>
                {projects.map((project, i) => (
                    <ProjectPanel key={project.id} project={project} index={i} count={projects.length} progress={scrollYProgress} />
                ))}
            </Stack>
        </section>
    );
};

export default Projects;
