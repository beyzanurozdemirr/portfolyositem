import React, { useRef } from 'react';
import styled from 'styled-components';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Tilt from '../components/Tilt';
import { Container, Reveal, ScrollText, Section, SectionTitle } from '../components/ui';
import { about, interests, profile } from '../data/profile';

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 8fr);
  align-items: start;
  gap: clamp(2.5rem, 7vw, 7rem);
  margin-top: clamp(3rem, 7vw, 6rem);

  @media (max-width: 900px) { grid-template-columns: minmax(0, 1fr); }
`;

const Portrait = styled.div`
  position: relative;
  max-width: 420px;
  transform-style: preserve-3d;

  img {
    position: relative;
    width: 100%;
    height: auto;
    aspect-ratio: 1 / 1.05;
    object-fit: cover;
    border-radius: 20px;
    box-shadow: 0 50px 90px -40px rgba(0, 0, 0, 0.9);
    transform: translateZ(40px);
  }
`;

const Plate = styled(motion.div)`
  position: absolute;
  inset: 0;
  border-radius: 20px;
  ${({ $solid }) => ($solid
        ? 'background: linear-gradient(140deg, var(--violet), var(--blue));'
        : 'border: 1.5px solid var(--accent);')}
`;

/* Metin, başlığın sağ altına kayarak asimetrik bir düzen kurar */
const Story = styled.div`
  padding-top: clamp(0rem, 7vw, 6rem);
`;

const Statement = styled(ScrollText)`
  font-family: var(--display);
  font-size: clamp(1.4rem, 2.7vw, 2.4rem);
  font-weight: 500;
  line-height: 1.38;
  letter-spacing: -0.035em;
`;

const Paragraph = styled(ScrollText)`
  max-width: 54ch;
  margin-top: 1.75rem;
  font-size: clamp(1.05rem, 1.4vw, 1.25rem);
`;

/* İlgi alanları: kaydırdıkça zıt yönlere akan iki satır */
const Strip = styled.div`
  overflow: clip;
  margin-top: clamp(5rem, 10vw, 9rem);
`;

const Track = styled(motion.ul)`
  display: flex;
  gap: clamp(1.5rem, 4vw, 3.5rem);
  width: max-content;
  padding: 0.35rem 0;

  li {
    display: flex;
    align-items: center;
    gap: clamp(1.5rem, 4vw, 3.5rem);
    font-family: var(--display);
    font-size: clamp(1.7rem, 4.6vw, 4rem);
    font-weight: 600;
    letter-spacing: -0.045em;
    line-height: 1.4;
    white-space: nowrap;
    color: ${({ $dim }) => ($dim ? '#6F6A86' : 'var(--text)')};
  }
  li::after {
    content: '';
    width: 0.32em;
    height: 0.32em;
    border-radius: 0.07em;
    background: ${({ $dim }) => ($dim ? '#4A4660' : 'var(--violet)')};
    transform: rotate(45deg);
  }
`;

const About = () => {
    const ref = useRef(null);
    const stripRef = useRef(null);
    const reducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const { scrollYProgress: stripProgress } = useScroll({ target: stripRef, offset: ['start end', 'end start'] });
    const parallax = (value) => (reducedMotion ? undefined : value);
    const plateX = useTransform(scrollYProgress, [0, 1], [-46, 26]);
    const plateY = useTransform(scrollYProgress, [0, 1], [70, -30]);
    const frameX = useTransform(scrollYProgress, [0, 1], [46, 14]);
    const frameY = useTransform(scrollYProgress, [0, 1], [-60, 44]);
    const left = useTransform(stripProgress, [0, 1], ['0%', '-32%']);
    const right = useTransform(stripProgress, [0, 1], ['-32%', '0%']);
    const half = Math.ceil(interests.length / 2);

    return (
        <Section id="about" data-scene="about">
            <Container>
                <SectionTitle text="Hakkımda" />
                <Grid ref={ref}>
                    <Reveal from="left">
                        <Tilt max={10}>
                            <Portrait>
                                <Plate $solid aria-hidden="true" style={{ x: parallax(plateX), y: parallax(plateY), z: -40 }} />
                                <img src={`${process.env.PUBLIC_URL}/avatar.jpg`} alt={profile.name} width="700" height="735" loading="lazy" />
                                <Plate aria-hidden="true" style={{ x: parallax(frameX), y: parallax(frameY), z: 90 }} />
                            </Portrait>
                        </Tilt>
                    </Reveal>
                    <Story>
                        <Statement>{about[0]}</Statement>
                        {about.slice(1).map((text) => <Paragraph key={text}>{text}</Paragraph>)}
                    </Story>
                </Grid>
            </Container>
            <Strip ref={stripRef}>
                <h3 style={{ position: 'absolute', clipPath: 'inset(50%)' }}>İlgi alanlarım</h3>
                {[[interests.slice(0, half), left], [interests.slice(half), right]].map(([items, x], row) => (
                    <Track key={items[0]} $dim={row === 1} style={{ x: parallax(x) }}>
                        {/* Satır ekranı doldursun diye liste yinelenir, kopyaları ekran okuyucudan gizlenir */}
                        {[0, 1, 2].flatMap((copy) => items.map((item) => (
                            <li key={`${copy}${item}`} aria-hidden={copy > 0}>{item}</li>
                        )))}
                    </Track>
                ))}
            </Strip>
        </Section>
    );
};

export default About;
