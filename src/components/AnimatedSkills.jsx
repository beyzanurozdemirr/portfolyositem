import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Reveal, glass, glassHover } from './ui';
import { focusAreas } from '../data/skills';

// Animasyon kütüphanesi ve dosyaları ilk açılışı yavaşlatmasın diye bölüme yaklaşınca yüklenir.
const Lottie = lazy(() => import('lottie-react'));

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;

  > div { height: 100%; }

  @media (max-width: 980px) { grid-template-columns: minmax(0, 1fr); }
`;

const Card = styled.article`
  ${glass}
  ${glassHover}
  height: 100%;
  padding: clamp(1.4rem, 2.5vw, 1.9rem);

  h3 { margin-top: 1.25rem; font-size: 1.3rem; font-weight: 700; }
  p { margin-top: 0.75rem; color: var(--muted); font-size: 0.975rem; }

  @media (min-width: 600px) and (max-width: 980px) {
    display: grid;
    grid-template-columns: 200px 1fr;
    column-gap: 1.75rem;
    align-items: center;
    h3 { margin-top: 0; }
  }
`;

/* Hazır animasyonların yeşil ve turuncu tonlarını site paletindeki mora çevirir */
const Stage = styled.div`
  height: 190px;
  display: grid;
  place-items: center;
  filter: grayscale(1) sepia(1) hue-rotate(205deg) saturate(2.3) brightness(0.95);

  > div { width: 100%; height: 190px; }
`;

const NO_LAYERS = [];

const Animation = ({ load, hiddenLayers = NO_LAYERS }) => {
    const reducedMotion = useReducedMotion();
    const player = useRef(null);
    const [data, setData] = useState(null);
    const { ref, inView } = useInView({ rootMargin: '200px 0px' });

    useEffect(() => {
        if (!inView || data) return undefined;
        let alive = true;
        load()
            .then(({ default: json }) => {
                if (alive) setData({ ...json, layers: json.layers.filter(({ nm }) => !hiddenLayers.includes(nm)) });
            })
            .catch(() => {}); // Animasyon yüklenemezse kart metniyle görünmeye devam eder
        return () => { alive = false; };
    }, [inView, data, load, hiddenLayers]);

    // Ekran dışındayken durur
    useEffect(() => {
        if (reducedMotion) return;
        if (inView) player.current?.play();
        else player.current?.pause();
    }, [inView, reducedMotion]);

    return (
        <Stage ref={ref} aria-hidden="true">
            {data && (
                <Suspense fallback={null}>
                    <Lottie
                        lottieRef={player}
                        animationData={data}
                        loop
                        autoplay={!reducedMotion}
                        onDOMLoaded={() => reducedMotion && player.current?.goToAndStop(90, true)}
                    />
                </Suspense>
            )}
        </Stage>
    );
};

const AnimatedSkills = () => (
    <Grid>
        {focusAreas.map(({ title, description, loadAnimation, hiddenLayers }, i) => (
            <Reveal key={title} delay={i * 0.08}>
                <Card>
                    <Animation load={loadAnimation} hiddenLayers={hiddenLayers} />
                    <div>
                        <h3>{title}</h3>
                        <p>{description}</p>
                    </div>
                </Card>
            </Reveal>
        ))}
    </Grid>
);

export default AnimatedSkills;
