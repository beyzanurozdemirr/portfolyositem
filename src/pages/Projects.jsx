import React from 'react';
import styled from 'styled-components';
import ProjectCard from '../components/ProjectCard';
import ProjectScene from '../components/ProjectScene';
import Tilt from '../components/Tilt';
import { Container, Reveal, Section, SectionTitle } from '../components/ui';
import { projects } from '../data/projects';

const Scenes = styled.div`
  display: grid;
  gap: clamp(5rem, 11vw, 9rem);
  margin: clamp(3rem, 6vw, 5rem) 0 clamp(5rem, 10vw, 8rem);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;

  @media (max-width: 720px) { grid-template-columns: minmax(0, 1fr); }
`;

const Projects = () => (
    <Section id="projects">
        <Container>
            <Reveal><SectionTitle>Projeler</SectionTitle></Reveal>
            <Scenes>
                {projects.filter(({ large }) => large).map((project, i) => (
                    <ProjectScene key={project.id} project={project} flipped={i % 2 === 1} />
                ))}
            </Scenes>
            <Grid>
                {projects.filter(({ large }) => !large).map((project, i) => (
                    <Reveal key={project.id} delay={(i % 2) * 0.1}>
                        <Tilt><ProjectCard project={project} /></Tilt>
                    </Reveal>
                ))}
            </Grid>
        </Container>
    </Section>
);

export default Projects;
