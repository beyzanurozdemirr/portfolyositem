import React from 'react';
import styled from 'styled-components';
import ProjectCard from '../components/ProjectCard';
import { Container, Reveal, Section, SectionTitle } from '../components/ui';
import { projects } from '../data/projects';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: clamp(2rem, 4vw, 3.5rem);

  > div[data-large='true'] { grid-column: 1 / -1; }

  @media (max-width: 720px) { grid-template-columns: minmax(0, 1fr); }
`;

const Projects = () => (
    <Section id="projects">
        <Container>
            <Reveal><SectionTitle>Projeler</SectionTitle></Reveal>
            <Grid>
                {projects.map((project, i) => (
                    <Reveal key={project.id} data-large={Boolean(project.large)}>
                        <ProjectCard project={project} flipped={i % 2 === 1} />
                    </Reveal>
                ))}
            </Grid>
        </Container>
    </Section>
);

export default Projects;
