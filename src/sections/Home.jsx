import React, { useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { Container, IconLink, Magnetic, PrimaryLink, SecondaryLink, ease, external } from '../components/ui';
import { profile } from '../data/profile';

const Hero = styled.section`
  position: relative;
  display: grid;
  align-items: center;
  min-height: 100vh;
  min-height: 100svh;
  padding: calc(var(--nav-height) + 1rem) 0 6rem;

  @media (max-width: 960px) {
    align-items: end;
    padding-top: 27svh;
    padding-bottom: 5.25rem;

    /* Metin, arkasındaki kürenin üzerinde okunaklı kalsın */
    &::before {
      content: '';
      position: absolute;
      inset: 25% 0 0;
      background: linear-gradient(transparent, rgba(17, 17, 22, 0.88) 38%, var(--bg));
    }
  }
`;

const Content = styled(Container)`
  position: relative;
`;

const Name = styled.h1`
  font-size: clamp(2.7rem, 7.4vw, 7.4rem);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -0.055em;
`;

const Line = styled.span`
  display: block;
  overflow: hidden;
  padding: 0.12em 0.08em 0.06em 0;
  margin: -0.1em 0;
  white-space: nowrap;
`;

const Role = styled(motion.p)`
  margin-top: 1.75rem;
  color: var(--accent);
  font-size: clamp(1rem, 1.5vw, 1.3rem);
  font-weight: 700;
`;

const Intro = styled(motion.p)`
  max-width: 44ch;
  margin-top: 0.75rem;
  color: var(--text);
  font-size: clamp(1.02rem, 1.3vw, 1.2rem);
  text-shadow: 0 0 18px var(--bg);
`;

const Actions = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2.25rem;
`;

const fall = keyframes`
  0%   { transform: translateY(0); opacity: 1; }
  70%  { transform: translateY(16px); opacity: 0; }
  100% { transform: translateY(0); opacity: 0; }
`;

const ScrollCue = styled.a`
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  transform: translateX(-50%);
  color: var(--muted);
  font-size: 0.95rem;
  font-weight: 600;

  &:hover { color: var(--text); }

  span {
    width: 24px;
    height: 40px;
    padding-top: 8px;
    border: 1.5px solid rgba(167, 139, 250, 0.5);
    border-radius: 12px;
  }
  span::before {
    content: '';
    display: block;
    width: 4px;
    height: 7px;
    margin: 0 auto;
    border-radius: 2px;
    background: var(--accent);
    animation: ${fall} 1.9s ease-in-out infinite;
  }
`;

const Home = ({ ready }) => {
    const ref = useRef(null);
    const reducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
    const rotateX = useTransform(scrollYProgress, [0, 1], [0, 24]);
    const opacity = useTransform(scrollYProgress, [0.1, 0.75], [1, 0]);

    const rise = (delay) => ({
        initial: { opacity: 0, y: 26 },
        animate: ready ? { opacity: 1, y: 0 } : undefined,
        transition: { duration: 0.9, delay, ease },
    });

    return (
        <Hero id="home" data-scene="home" ref={ref}>
            <Content>
                <motion.div
                    style={reducedMotion ? undefined : { y, rotateX, opacity, transformPerspective: 1000, transformOrigin: '0% 100%' }}
                >
                    <Name aria-label={profile.name}>
                        {profile.displayName.map((line, i) => (
                            <Line key={line} aria-hidden="true">
                                <motion.span
                                    style={{ display: 'inline-block' }}
                                    initial={{ y: '160%', rotate: 4 }}
                                    animate={ready ? { y: 0, rotate: 0 } : undefined}
                                    transition={{ duration: 1.1, delay: 0.15 + i * 0.13, ease }}
                                >
                                    {line}
                                </motion.span>
                            </Line>
                        ))}
                    </Name>
                    <Role {...rise(0.65)} lang="en">{profile.headline}</Role>
                    <Intro {...rise(0.78)}>{profile.tagline}</Intro>
                    <Actions {...rise(0.91)}>
                        <Magnetic><PrimaryLink href="#projects">Projelerimi Keşfet</PrimaryLink></Magnetic>
                        <Magnetic><SecondaryLink href="#contact">Benimle İletişime Geç</SecondaryLink></Magnetic>
                        <Magnetic><IconLink href={profile.github} aria-label="GitHub" {...external}><FaGithub /></IconLink></Magnetic>
                        <Magnetic><IconLink href={profile.linkedin} aria-label="LinkedIn" {...external}><FaLinkedin /></IconLink></Magnetic>
                        <Magnetic><IconLink href={`mailto:${profile.email}`} aria-label="E-posta"><FaEnvelope /></IconLink></Magnetic>
                    </Actions>
                </motion.div>
            </Content>
            <ScrollCue href="#about"><span aria-hidden="true" />Kaydır</ScrollCue>
        </Hero>
    );
};

export default Home;
