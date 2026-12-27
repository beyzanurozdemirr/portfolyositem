import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import TechGraph from '../components/TechGraph';
import { Container, PrimaryLink, SecondaryLink, external } from '../components/ui';
import { profile } from '../data/profile';

const Hero = styled.section`
  display: flex;
  align-items: center;
  min-height: 100vh;
  min-height: 100svh;
  padding: calc(var(--nav-height) + 2.5rem) 0 4rem;
`;

const Grid = styled(Container)`
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(2.5rem, 5vw, 5rem);

  @media (max-width: 980px) { grid-template-columns: minmax(0, 1fr); }
`;

const Name = styled.h1`
  font-size: clamp(3rem, 7.2vw, 6rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.05em;
`;

const Role = styled.p`
  margin-top: 1.5rem;
  font-size: clamp(1.15rem, 2vw, 1.5rem);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: var(--accent-soft);
`;

const Intro = styled.p`
  max-width: 52ch;
  margin-top: 1rem;
  color: var(--muted);
  font-size: clamp(1rem, 1.3vw, 1.1rem);
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2.25rem;
`;

const GraphNote = styled.p`
  margin-top: 1rem;
  color: var(--muted);
  font-size: 0.9rem;
  text-align: center;
`;

const fadeIn = (delay) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

const Home = ({ onSelectProject }) => (
    <Hero id="home">
        <Grid>
            <motion.div {...fadeIn(0)}>
                <Name>{profile.name}</Name>
                <Role>{profile.role}</Role>
                <Intro>{profile.intro}</Intro>
                <Actions>
                    <PrimaryLink href="#contact"><FaEnvelope aria-hidden="true" /> İletişime geç</PrimaryLink>
                    <SecondaryLink href={profile.github} {...external}><FaGithub aria-hidden="true" /> GitHub</SecondaryLink>
                    <SecondaryLink href={profile.linkedin} {...external}><FaLinkedin aria-hidden="true" /> LinkedIn</SecondaryLink>
                </Actions>
            </motion.div>
            <motion.div {...fadeIn(0.15)}>
                <TechGraph onSelectProject={onSelectProject} />
                <GraphNote>Bir teknoloji seç, hangi projelerimde kullandığımı gör.</GraphNote>
            </motion.div>
        </Grid>
    </Hero>
);

export default Home;
