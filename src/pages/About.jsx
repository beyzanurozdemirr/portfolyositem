import React from 'react';
import styled from 'styled-components';
import { Container, Reveal, Section, SectionTitle } from '../components/ui';
import { about, profile, timeline } from '../data/profile';

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  align-items: start;
  gap: clamp(2rem, 5vw, 5rem);
  margin-top: clamp(2rem, 4vw, 3.5rem);

  @media (max-width: 860px) { grid-template-columns: minmax(0, 1fr); }
`;

const Photo = styled.img`
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1.05;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 0 0 0 1px var(--line), var(--glow);

  @media (max-width: 860px) { max-width: 340px; }
`;

const Statement = styled.p`
  font-size: clamp(1.25rem, 2.3vw, 1.7rem);
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -0.02em;
  text-wrap: pretty;
`;

const Paragraph = styled.p`
  max-width: 58ch;
  margin-top: 0.9rem;
  color: var(--muted);
  font-size: 1.05rem;
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem clamp(1.5rem, 3vw, 3rem);
  margin-top: 2.75rem;

  @media (max-width: 600px) { grid-template-columns: minmax(0, 1fr); }

  h3 { font-size: 1.15rem; font-weight: 700; }
  ul { margin-top: 0.75rem; }
  li {
    padding: 0.9rem 0;
    border-top: 1px solid var(--line);
    line-height: 1.45;
  }
  strong { display: block; font-weight: 600; }
  span { color: var(--muted); font-size: 0.95rem; }
`;

const About = () => (
    <Section id="about">
        <Container>
            <Reveal><SectionTitle>Hakkımda</SectionTitle></Reveal>
            <Grid>
                <Reveal>
                    <Photo src={`${process.env.PUBLIC_URL}/avatar.jpg`} alt={profile.name} width="700" height="735" loading="lazy" />
                </Reveal>
                <Reveal delay={0.08}>
                    <Statement>{about.statement}</Statement>
                    {about.paragraphs.map((text) => <Paragraph key={text}>{text}</Paragraph>)}
                    <Columns>
                        {timeline.map(({ title, items }) => (
                            <div key={title}>
                                <h3>{title}</h3>
                                <ul>
                                    {items.map(({ name, detail, year }) => (
                                        <li key={name}>
                                            <strong>{name}</strong>
                                            <span>{year ? `${detail}, ${year}` : detail}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </Columns>
                </Reveal>
            </Grid>
        </Container>
    </Section>
);

export default About;
