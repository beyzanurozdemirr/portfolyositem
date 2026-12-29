import React from 'react';
import styled from 'styled-components';
import Tilt from './Tilt';
import { ProjectLinks, Shot, Tags } from './ProjectParts';
import { Reveal, glass } from './ui';

/* Öne çıkan projeler: kart yok, büyük başlık ve yanında cam çerçeveli ekran görüntüleri */
const Row = styled.article`
  display: grid;
  grid-template-columns: ${({ $flipped }) => ($flipped ? 'minmax(0, 7fr) minmax(0, 5fr)' : 'minmax(0, 5fr) minmax(0, 7fr)')};
  align-items: center;
  gap: clamp(2rem, 5vw, 4.5rem);
  scroll-margin-top: calc(var(--nav-height) + 3rem);
  outline-offset: 1rem;

  > :last-child { order: ${({ $flipped }) => ($flipped ? -1 : 0)}; }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    > :last-child { order: 0; }
  }

  h3 { font-size: clamp(2.2rem, 4.2vw, 3.5rem); }
  p {
    margin-top: 1.1rem;
    color: var(--muted);
    font-size: 1.08rem;
    text-shadow: 0 1px 12px var(--bg);
  }
`;

const Frame = styled.div`
  ${glass}
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 11;

  img:first-child { width: 80%; right: -5%; bottom: -5%; z-index: 1; }
  img:last-child:not(:first-child) { width: 74%; left: 5%; top: 7%; }
`;

const ProjectScene = ({ project, flipped }) => (
    <Row id={project.id} $flipped={flipped} tabIndex={-1}>
        <Reveal from={flipped ? 'right' : 'left'}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <Tags items={project.techStack} />
            <ProjectLinks project={project} />
        </Reveal>
        <Reveal from={flipped ? 'left' : 'right'}>
            <Tilt max={5}>
                <Frame>
                    {project.images.map(({ alt, ...image }) => <Shot key={image.src} {...image} alt={alt} loading="lazy" />)}
                </Frame>
            </Tilt>
        </Reveal>
    </Row>
);

export default ProjectScene;
