import React from 'react';
import styled from 'styled-components';
import ProjectCard from '../components/ProjectCard';
import { Container, Reveal, SecondaryButton, Section, SectionTitle } from '../components/ui';
import { projects } from '../data/projects';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  margin: clamp(2rem, 4vw, 3.5rem) 0 2.5rem;

  > div:first-child { grid-column: 1 / -1; }

  @media (max-width: 720px) { grid-template-columns: minmax(0, 1fr); }
`;

const Center = styled.div`
  display: flex;
  justify-content: center;
`;

const Projects = ({ showAll, onToggle }) => (
    <Section id="projects">
        <Container>
            <Reveal><SectionTitle>Projeler</SectionTitle></Reveal>
            <Grid id="project-list">
                {projects.filter((project) => showAll || project.featured).map((project, i) => (
                    <Reveal key={project.id}>
                        <ProjectCard project={project} large={i === 0} />
                    </Reveal>
                ))}
            </Grid>
            <Center>
                <SecondaryButton type="button" aria-expanded={showAll} aria-controls="project-list" onClick={onToggle}>
                    {showAll ? 'Daha Az Göster' : 'Daha Fazla Göster'}
                </SecondaryButton>
            </Center>
        </Container>
    </Section>
);

export default Projects;
