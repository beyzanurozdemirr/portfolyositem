import React from 'react';
import styled from 'styled-components';
import { FaBullseye, FaPalette, FaUserGraduate } from 'react-icons/fa';
import { Container, Reveal, Section, SectionTitle, glass, glassHover } from '../components/ui';
import { about, facts, profile } from '../data/profile';

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  align-items: start;
  gap: clamp(1.5rem, 4vw, 4rem);
  margin-top: clamp(2rem, 4vw, 3.5rem);

  @media (max-width: 860px) { grid-template-columns: minmax(0, 1fr); }
`;

const Profile = styled.figure`
  ${glass}
  overflow: hidden;

  @media (min-width: 861px) {
    position: sticky;
    top: calc(var(--nav-height) + 1.5rem);
  }

  img {
    width: 100%;
    aspect-ratio: 1 / 1.05;
    object-fit: cover;
    object-position: center 22%;
  }

  @media (min-width: 560px) and (max-width: 860px) {
    display: grid;
    grid-template-columns: 240px 1fr;
    align-items: center;
  }
`;

const Facts = styled.dl`
  padding: 0.5rem 1.5rem;

  div {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0 1rem;
    padding: 0.8rem 0;
  }
  div + div { border-top: 1px solid var(--line); }
  dt { color: var(--muted); font-size: 0.95rem; }
  dd { font-weight: 600; font-size: 0.95rem; }
`;

const Cards = styled.div`
  display: grid;
  gap: 1.25rem;
`;

const Card = styled.article`
  ${glass}
  ${glassHover}
  padding: clamp(1.4rem, 3vw, 2rem);

  h3 {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 1.3rem;
    font-weight: 700;
  }
  svg { color: var(--accent); font-size: 1.15em; }
  p { margin-top: 0.9rem; color: var(--muted); }
`;

const cards = [
    { title: 'Eğitim', icon: FaUserGraduate, text: about.education },
    { title: 'Hedefler', icon: FaBullseye, text: about.goals },
    { title: 'Hobiler', icon: FaPalette, text: about.hobbies },
];

const About = () => (
    <Section id="about">
        <Container>
            <Reveal><SectionTitle>Hakkımda</SectionTitle></Reveal>
            <Grid>
                <Reveal style={{ height: '100%' }}>
                    <Profile>
                        <img src={`${process.env.PUBLIC_URL}/avatar.jpg`} alt={profile.name} loading="lazy" />
                        <figcaption>
                            <Facts>
                                {facts.map(({ label, value }) => (
                                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                                ))}
                            </Facts>
                        </figcaption>
                    </Profile>
                </Reveal>
                <Cards>
                    {cards.map(({ title, icon: Icon, text }) => (
                        <Reveal key={title}>
                            <Card>
                                <h3><Icon aria-hidden="true" /> {title}</h3>
                                <p>{text}</p>
                            </Card>
                        </Reveal>
                    ))}
                </Cards>
            </Grid>
        </Container>
    </Section>
);

export default About;
