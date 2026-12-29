import React, { useRef } from 'react';
import styled from 'styled-components';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import Tilt from '../components/Tilt';
import { Container, Reveal, Section, SectionTitle, ease, glass } from '../components/ui';
import { education, experience } from '../data/profile';

const Track = styled.div`
  position: relative;
  display: grid;
  gap: clamp(2rem, 5vw, 3.5rem);
  margin-top: clamp(3rem, 7vw, 6rem);
  --axis: 50%;

  @media (max-width: 760px) { --axis: 9px; }
`;

const Rail = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--axis);
  width: 2px;
  margin-left: -1px;
  background: rgba(167, 139, 250, 0.16);

  div {
    height: 100%;
    transform-origin: top;
    background: linear-gradient(180deg, var(--blue), var(--violet) 40%, var(--accent));
    box-shadow: 0 0 22px var(--violet);
  }
`;

const Item = styled.div`
  position: relative;
  width: calc(50% - 3rem);
  margin-left: ${({ $right }) => ($right ? 'auto' : 0)};

  @media (max-width: 760px) { width: auto; margin-left: 2.5rem; }
`;

const Node = styled(motion.span)`
  position: absolute;
  top: 2.4rem;
  ${({ $right }) => ($right ? 'left' : 'right')}: calc(-3rem - 9px);
  width: 18px;
  height: 18px;
  border-radius: 5px;
  background: var(--accent);
  box-shadow: 0 0 0 6px var(--bg), 0 0 30px 6px rgba(118, 86, 232, 0.8);

  @media (max-width: 760px) { right: auto; left: calc(-2.5rem); }
`;

const Card = styled.article`
  ${glass}
  padding: clamp(1.4rem, 3vw, 2.25rem);
  transition: border-color 0.3s, box-shadow 0.3s;

  &:hover { border-color: var(--edge-strong); box-shadow: 0 40px 80px -40px rgba(118, 86, 232, 0.7); }

  time, em {
    display: block;
    margin-bottom: 0.9rem;
    font-family: var(--display);
    font-style: normal;
    letter-spacing: -0.04em;
  }
  time { color: var(--accent); font-size: clamp(2.2rem, 4.6vw, 3.8rem); font-weight: 700; line-height: 1; }
  em { color: var(--sky); font-size: 1rem; font-weight: 500; }
  h3 { font-size: clamp(1.1rem, 1.7vw, 1.45rem); line-height: 1.3; }
  p { margin-top: 0.5rem; color: var(--muted); }
`;

const Timeline = () => {
    const ref = useRef(null);
    const reducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] });
    const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
    const items = [...experience.map((item) => ({ ...item, kind: 'Deneyim' })), ...education.map((item) => ({ ...item, kind: 'Eğitim' }))];

    return (
        <Section id="timeline" data-scene="timeline">
            <Container>
                <SectionTitle text="Deneyim ve Eğitim" />
                <Track ref={ref}>
                    <Rail aria-hidden="true"><motion.div style={reducedMotion ? undefined : { scaleY }} /></Rail>
                    {items.map(({ name, detail, year, kind }, i) => (
                        <Item key={name} $right={i % 2 === 1}>
                            <Node
                                aria-hidden="true"
                                $right={i % 2 === 1}
                                initial={{ scale: 0, rotate: 0 }}
                                whileInView={{ scale: 1, rotate: 45 }}
                                viewport={{ once: true, margin: '0px 0px -30% 0px' }}
                                transition={{ duration: 0.6, ease }}
                            />
                            <Reveal from={i % 2 ? 'right' : 'left'}>
                                <Tilt max={7}>
                                    <Card>
                                        {year && <time dateTime={year}>{year}</time>}
                                        <em>{kind}</em>
                                        <h3>{name}</h3>
                                        <p>{detail}</p>
                                    </Card>
                                </Tilt>
                            </Reveal>
                        </Item>
                    ))}
                </Track>
            </Container>
        </Section>
    );
};

export default Timeline;
