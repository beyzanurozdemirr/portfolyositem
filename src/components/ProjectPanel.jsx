import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub, FaLock } from 'react-icons/fa';
import Tilt from './Tilt';
import FeatureMasks from './FeatureMasks';
import { Container, Magnetic, Reveal, RisingText, SecondaryLink, external } from './ui';

/* Geniş ekranda her proje tam ekran bir sahnedir; sıradaki, öncekinin üzerine kayar. */
export const STACK_QUERY = '(min-width: 961px) and (min-height: 640px)';

const Panel = styled.article`
  position: relative;
  border-radius: 36px 36px 0 0;
  outline-offset: -6px;

  @media ${STACK_QUERY} {
    position: sticky;
    top: 0;
    height: 100vh;
  }
`;

const Scene = styled(motion.div)`
  position: relative;
  display: grid;
  align-items: center;
  height: 100%;
  padding: calc(var(--nav-height) + 1rem) 0 2.5rem;
  overflow: hidden;
  border-top: 1px solid color-mix(in srgb, var(--tone) 45%, transparent);
  border-radius: inherit;
  background:
    radial-gradient(55% 75% at ${({ $flipped }) => ($flipped ? '22%' : '78%')} 50%, color-mix(in srgb, var(--tone) 34%, transparent), transparent 72%),
    linear-gradient(180deg, var(--ground), #14141B);

  @media (max-width: 960px) { padding: 4rem 0; }
`;

/* Üzeri kapanırken kararan örtü */
const Shade = styled(motion.div)`
  position: absolute;
  inset: 0;
  z-index: 3;
  background: #0B0B0F;
  pointer-events: none;
`;

const Grid = styled(Container)`
  display: grid;
  grid-template-columns: ${({ $flipped }) => ($flipped ? 'minmax(0, 7fr) minmax(0, 5fr)' : 'minmax(0, 5fr) minmax(0, 7fr)')};
  align-items: center;
  gap: clamp(2rem, 5vw, 5rem);

  > :last-child { order: ${({ $flipped }) => ($flipped ? -1 : 0)}; }

  @media (max-width: 960px) {
    grid-template-columns: minmax(0, 1fr);
    > :last-child { order: -1; }
  }
`;

const Title = styled(RisingText)`
  font-size: clamp(1.75rem, 3.3vw, 3.2rem);
  hyphens: manual;
`;

const Copy = styled.div`
  p { max-width: 52ch; margin-top: 1.25rem; color: #C6C2D3; font-size: clamp(1rem, 1.15vw, 1.13rem); }
`;

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1.5rem 0 1.75rem;

  li {
    padding: 0.3rem 0.85rem;
    border-radius: 999px;
    background: color-mix(in srgb, var(--tone) 22%, #1C1B24);
    color: color-mix(in srgb, var(--tone) 35%, #fff);
    font-size: 0.92rem;
    font-weight: 600;
  }
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;

  > small { display: flex; align-items: center; gap: 0.6rem; min-height: 54px; color: var(--muted); font-size: 1rem; }
  > small svg { color: var(--tone); }
`;

/* Görseller farklı derinliklerde durur, eğilince birbirinden ayrılır */
const Stage = styled.div`
  position: relative;
  aspect-ratio: 16 / 10.5;
  transform-style: preserve-3d;
`;

const Shot = styled.figure`
  position: absolute;
  overflow: hidden;
  border-radius: 14px;
  background: var(--card);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--tone) 40%, transparent), 0 50px 80px -36px rgba(0, 0, 0, 0.95);

  img, svg { width: 100%; height: auto; transition: transform 0.9s var(--ease); }

  @media (hover: hover) { ${Stage}:hover & img, ${Stage}:hover & svg { transform: scale(1.045); } }

  /* İmleci izleyen ışık */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    opacity: 0;
    background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--tone) 32%, transparent), transparent 65%);
    transition: opacity 0.4s;
  }
  ${Stage}:hover &::after { opacity: 1; }
`;

const place = (index, count, { width, height }) => {
    if (count > 1) {
        return index === 0
            ? { width: '82%', right: 0, bottom: 0, transform: 'translateZ(70px)', zIndex: 1 }
            : { width: '74%', left: 0, top: 0, transform: 'translateZ(-20px)' };
    }
    // Kareye yakın görsel sahneye sığacak kadar daraltılır
    const share = Math.min(100, Math.round((width / height) * (10.5 / 16) * 100));
    return { width: `${share}%`, left: `${(100 - share) / 2}%`, top: '50%', transform: 'translateY(-50%) translateZ(40px)' };
};

const useStacked = () => {
    const [stacked, setStacked] = useState(false);
    useEffect(() => {
        const query = window.matchMedia?.(STACK_QUERY);
        if (!query) return undefined;
        const update = () => setStacked(query.matches);
        update();
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);
    return stacked;
};

const ProjectPanel = ({ project, index, count, progress }) => {
    const { id, title, description, caption, techStack, github, liveLink, images = [], illustration, theme } = project;
    const ref = useRef(null);
    const reducedMotion = useReducedMotion();
    const recedes = useStacked() && !reducedMotion; // yalnızca üst üste binen düzende
    const flipped = index % 2 === 1;

    // Bir sonraki sahne üzerine kayarken bu sahne geriye çekilir
    const step = 1 / (count - 1);
    const range = [index * step, (index + 1) * step];
    const isLast = index === count - 1;
    const scale = useTransform(progress, range, [1, isLast ? 1 : 0.9]);
    const shade = useTransform(progress, range, [0, isLast ? 0 : 0.72]);

    // Görsel, sahne ekrana girerken uzaktan yaklaşır
    const { scrollYProgress: entering } = useScroll({ target: ref, offset: ['start end', 'start start'] });
    const zoom = useTransform(entering, [0, 1], [0.72, 1]);
    const turn = useTransform(entering, [0, 1], [flipped ? -26 : 26, 0]);

    return (
        <Panel id={id} ref={ref} tabIndex={-1} data-project={index} style={{ '--tone': theme.tone, '--ground': theme.ground }}>
            <Scene $flipped={flipped} style={recedes ? { scale } : undefined}>
                <Grid $flipped={flipped}>
                    <Copy>
                        <Title level={3} text={title} />
                        <Reveal delay={0.15}>
                            <p>{description}</p>
                            {caption && <p>{caption}</p>}
                            <Tags aria-label="Kullanılan teknolojiler">
                                {techStack.map((tech) => <li key={tech}>{tech}</li>)}
                            </Tags>
                            <Links>
                                {liveLink && (
                                    <Magnetic>
                                        <SecondaryLink href={liveLink} aria-label={`${title}, canlı`} {...external}>
                                            <FaExternalLinkAlt aria-hidden="true" /> Canlı
                                        </SecondaryLink>
                                    </Magnetic>
                                )}
                                {github ? (
                                    <Magnetic>
                                        <SecondaryLink href={github} aria-label={`${title}, GitHub`} {...external}>
                                            <FaGithub aria-hidden="true" /> GitHub
                                        </SecondaryLink>
                                    </Magnetic>
                                ) : (
                                    <small><FaLock aria-hidden="true" /> Kaynak kodu özel</small>
                                )}
                            </Links>
                        </Reveal>
                    </Copy>
                    <motion.div style={reducedMotion ? undefined : { scale: zoom, rotateY: turn, transformPerspective: 1300 }}>
                        <Tilt max={9}>
                            <Stage>
                                {illustration === 'featureMasks' && (
                                    <Shot style={place(0, 1, { width: 132, height: 84 })}><FeatureMasks /></Shot>
                                )}
                                {images.map(({ alt, ...image }, i) => (
                                    <Shot key={image.src} style={place(i, images.length, image)}>
                                        <img {...image} alt={alt} loading="lazy" />
                                    </Shot>
                                ))}
                            </Stage>
                        </Tilt>
                    </motion.div>
                </Grid>
                <Shade aria-hidden="true" style={{ opacity: recedes ? shade : 0 }} />
            </Scene>
        </Panel>
    );
};

export default ProjectPanel;
