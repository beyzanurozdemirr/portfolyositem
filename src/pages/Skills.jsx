import React from 'react';
import styled from 'styled-components';
import { Container, Reveal, Section, SectionTitle } from '../components/ui';
import { skillGroups } from '../data/skills';

const Rows = styled.dl`
  margin-top: clamp(2rem, 4vw, 3.5rem);
  border-bottom: 1px solid var(--line);
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
  gap: 0.9rem 2rem;
  padding: 1.5rem 0;
  border-top: 1px solid var(--line);

  dt { color: var(--muted); font-size: 1rem; line-height: 1.8rem; }

  @media (max-width: 720px) { grid-template-columns: minmax(0, 1fr); }
`;

const Items = styled.dd`
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem 1.9rem;

  span {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    font-size: clamp(1.05rem, 1.7vw, 1.3rem);
    font-weight: 600;
    line-height: 1.8rem;
    letter-spacing: -0.02em;
    transition: color 0.25s;
  }
  svg { color: var(--accent); font-size: 1.05em; transition: color 0.25s; }

  @media (hover: hover) {
    span:hover, span:hover svg { color: var(--accent-soft); }
  }
`;

const Skills = () => (
    <Section id="skills">
        <Container>
            <Reveal><SectionTitle>Yetenekler</SectionTitle></Reveal>
            <Reveal>
                <Rows>
                    {skillGroups.map(({ title, items }) => (
                        <Row key={title}>
                            <dt>{title}</dt>
                            <Items>
                                {items.map(({ name, icon: Icon }) => (
                                    <span key={name}>{Icon && <Icon aria-hidden="true" />}{name}</span>
                                ))}
                            </Items>
                        </Row>
                    ))}
                </Rows>
            </Reveal>
        </Container>
    </Section>
);

export default Skills;
