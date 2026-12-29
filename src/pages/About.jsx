import React from 'react';
import styled from 'styled-components';
import { Container, Reveal, Section, SectionTitle, glass, outlineText } from '../components/ui';
import { about, education, experience, profile } from '../data/profile';

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  align-items: center;
  gap: clamp(2rem, 5vw, 5rem);
  margin-top: clamp(2.5rem, 5vw, 4rem);

  @media (max-width: 860px) { grid-template-columns: minmax(0, 1fr); }
`;

const Photo = styled.img`
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1.05;
  object-fit: cover;
  border-radius: 16px;
  box-shadow: 0 0 0 1px var(--edge-strong), 0 0 80px -20px rgba(123, 77, 255, 0.9);

  @media (max-width: 860px) { max-width: 340px; }
`;

const Text = styled.div`
  text-shadow: 0 1px 12px var(--bg);

  p { max-width: 56ch; margin-top: 0.9rem; color: var(--muted); font-size: 1.08rem; }
  p:first-child {
    margin-top: 0;
    color: var(--text);
    font-family: var(--display);
    font-size: clamp(1.6rem, 3vw, 2.3rem);
    font-weight: 700;
    font-stretch: 88%;
    line-height: 1.2;
    text-wrap: pretty;
  }
`;

const Timeline = styled.div`
  ${glass}
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2.5rem clamp(2rem, 5vw, 4rem);
  margin-top: clamp(2.5rem, 6vw, 4.5rem);
  padding: clamp(1.5rem, 4vw, 2.75rem);

  @media (max-width: 860px) { grid-template-columns: minmax(0, 1fr); }

  h3 { margin-bottom: 0.75rem; font-size: 1.6rem; }
  li { padding: 1.1rem 0; border-top: 1px solid rgba(255, 255, 255, 0.1); line-height: 1.45; }
  strong { display: block; font-weight: 600; }
  small { color: var(--muted); font-size: 0.95rem; }
`;

const Job = styled.li`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 1.25rem;

  time {
    ${outlineText}
    font-family: var(--display);
    font-size: clamp(2.2rem, 4vw, 3rem);
    font-weight: 900;
    font-stretch: 115%;
    font-variant-numeric: tabular-nums;
    line-height: 1;
  }
`;

const About = () => (
    <Section id="about">
        <Container>
            <Reveal><SectionTitle>Hakkımda</SectionTitle></Reveal>
            <Grid>
                <Reveal from="left">
                    <Photo src={`${process.env.PUBLIC_URL}/avatar.jpg`} alt={profile.name} width="700" height="735" loading="lazy" />
                </Reveal>
                <Reveal from="right">
                    <Text>{about.map((text) => <p key={text}>{text}</p>)}</Text>
                </Reveal>
            </Grid>
            <Reveal>
                <Timeline>
                    <div>
                        <h3>Deneyim</h3>
                        <ul>
                            {experience.map(({ name, detail, year }) => (
                                <Job key={name}>
                                    <time dateTime={year}>{year}</time>
                                    <div><strong>{name}</strong><small>{detail}</small></div>
                                </Job>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3>Eğitim</h3>
                        <ul>
                            {education.map(({ name, detail }) => (
                                <li key={name}><strong>{name}</strong><small>{detail}</small></li>
                            ))}
                        </ul>
                    </div>
                </Timeline>
            </Reveal>
        </Container>
    </Section>
);

export default About;
