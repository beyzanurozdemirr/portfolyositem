import React, { useRef } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { PrimaryLink, SecondaryLink, external, outlineText } from '../components/ui';
import { profile } from '../data/profile';

const Hero = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  min-height: 100svh;
  padding: calc(var(--nav-height) + 1.5rem) 1.25rem 7rem;
  text-align: center;
`;

const Role = styled(motion.p)`
  color: var(--muted);
  font-weight: 500;
`;

const Name = styled.h1`
  margin-top: 1.25rem;
  font-size: clamp(2.6rem, 11.4vw, 10rem);
  font-weight: 900;
  font-stretch: 125%;
  line-height: 1;
  letter-spacing: -0.02em;
  user-select: none;
`;

const Word = styled.span`
  display: block;
  white-space: nowrap;
  margin-top: ${({ $outline }) => ($outline ? '0.02em' : 0)};
  ${({ $outline }) => !$outline && css`filter: drop-shadow(0 0 0.22em rgba(123, 77, 255, 0.55));`}
`;

const Letter = styled(motion.span)`
  display: inline-block;
  white-space: pre;
  line-height: 1.12;

  ${({ $outline }) => ($outline ? outlineText : css`
    color: transparent;
    background: linear-gradient(180deg, #fff 20%, #DCD3FF 58%, #9C83FF 92%);
    -webkit-background-clip: text;
    background-clip: text;
  `)}
`;

const Intro = styled(motion.p)`
  max-width: 48ch;
  margin-top: 1.5rem;
  font-size: clamp(1rem, 1.4vw, 1.15rem);
  text-shadow: 0 2px 14px var(--bg), 0 0 4px var(--bg);
`;

const Actions = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 2rem;
`;

const slide = keyframes`
  from { transform: translateY(-100%); }
  to   { transform: translateY(320%); }
`;

const ScrollCue = styled.a`
  position: absolute;
  bottom: 1.25rem;
  left: 50%;
  display: grid;
  justify-items: center;
  gap: 0.5rem;
  padding: 0.25rem 1rem;
  transform: translateX(-50%);
  color: var(--muted);
  font-size: 0.85rem;
  font-weight: 500;

  &:hover { color: var(--text); }

  span {
    width: 1px;
    height: 38px;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.12);
  }
  span::before {
    content: '';
    display: block;
    height: 33%;
    background: linear-gradient(transparent, var(--accent));
    animation: ${slide} 1.8s ease-in-out infinite;
  }
`;

const ease = [0.22, 1, 0.36, 1];
const rise = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
});

const AnimatedWord = ({ text, outline = false, offset = 0 }) => (
    <Word $outline={outline}>
        {[...text].map((letter, i) => (
            <Letter
                // Harfler tekrar edebildiği için sıra numarası anahtarın parçası
                key={`${letter}${i}`} // eslint-disable-line react/no-array-index-key
                $outline={outline}
                initial={{ opacity: 0, y: '60%' }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.1 + (offset + i) * 0.04, ease }}
            >
                {letter}
            </Letter>
        ))}
    </Word>
);

const Home = () => {
    const ref = useRef(null);
    const reducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    // Kaydırınca karşılama alanı portala doğru büyüyüp söner
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
    const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
    const [first, last] = profile.displayName;

    return (
        <Hero id="home" ref={ref}>
            <motion.div
                style={reducedMotion ? undefined : { scale, opacity }}
            >
                <Role {...rise(0.5)}>{profile.role}</Role>
                <Name aria-label={profile.name}>
                    <span aria-hidden="true">
                        <AnimatedWord text={first} />
                        <AnimatedWord text={last} outline offset={first.length} />
                    </span>
                </Name>
                <Intro {...rise(0.65)} style={{ marginInline: 'auto' }}>{profile.intro}</Intro>
                <Actions {...rise(0.8)}>
                    <PrimaryLink href="#projects">Projeleri gör</PrimaryLink>
                    <SecondaryLink href={profile.github} {...external}><FaGithub aria-hidden="true" /> GitHub</SecondaryLink>
                    <SecondaryLink href={profile.linkedin} {...external}><FaLinkedin aria-hidden="true" /> LinkedIn</SecondaryLink>
                </Actions>
            </motion.div>
            <ScrollCue href="#projects">Kaydır<span aria-hidden="true" /></ScrollCue>
        </Hero>
    );
};

export default Home;
