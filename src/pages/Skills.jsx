import React from 'react';
import styled from 'styled-components';
import TechGraph from '../components/TechGraph';
import { Container, Lead, Reveal, Section, SectionTitle, glass } from '../components/ui';
import { skillGroups } from '../data/skills';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: 1.5rem;
  margin-top: clamp(2.5rem, 5vw, 4rem);

  @media (max-width: 900px) { grid-template-columns: minmax(0, 1fr); }
`;

const Panel = styled.div`
  ${glass}
  padding: clamp(1.25rem, 3vw, 2rem) clamp(0.5rem, 2vw, 1.5rem);

  @media (min-width: 901px) {
    position: sticky;
    top: calc(var(--nav-height) + 1.5rem);
  }
`;

const Rows = styled.dl`
  ${glass}
  padding: clamp(1.4rem, 3vw, 2.25rem);

  > div { padding: 1.3rem 0; border-top: 1px solid rgba(255, 255, 255, 0.1); }
  > div:first-child { padding-top: 0; border-top: 0; }
  > div:last-child { padding-bottom: 0; }

  dt { color: var(--muted); font-size: 0.95rem; }
  dd { display: flex; flex-wrap: wrap; gap: 0.35rem 1.5rem; margin-top: 0.6rem; }
  dd span {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    font-family: var(--display);
    font-size: 1.3rem;
    font-weight: 600;
    font-stretch: 90%;
  }
  svg { color: var(--accent); font-size: 0.9em; }
`;

const Skills = ({ onSelectProject }) => (
    <Section id="skills">
        <Container>
            <Reveal>
                <SectionTitle>Yetenekler</SectionTitle>
                <Lead>Bir teknoloji seç, hangi projelerimde kullandığımı gör.</Lead>
            </Reveal>
            <Grid>
                <Reveal from="left" style={{ height: '100%' }}>
                    <Panel><TechGraph onSelectProject={onSelectProject} /></Panel>
                </Reveal>
                <Reveal from="right">
                    <Rows>
                        {skillGroups.map(({ title, items }) => (
                            <div key={title}>
                                <dt>{title}</dt>
                                <dd>
                                    {items.map(({ name, icon: Icon }) => (
                                        <span key={name}>{Icon && <Icon aria-hidden="true" />}{name}</span>
                                    ))}
                                </dd>
                            </div>
                        ))}
                    </Rows>
                </Reveal>
            </Grid>
        </Container>
    </Section>
);

export default Skills;
