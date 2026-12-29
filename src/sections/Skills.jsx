import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import TechGraph from '../components/TechGraph';
import Tilt from '../components/Tilt';
import { Container, Reveal, Section, SectionTitle, ease, glass } from '../components/ui';
import { skillGroups } from '../data/skills';

const Groups = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin: clamp(2rem, 4vw, 3rem) 0 clamp(2rem, 4vw, 3rem);

  button {
    min-height: 46px;
    padding: 0.5rem 1.15rem;
    border: 1px solid rgba(167, 139, 250, 0.28);
    border-radius: 999px;
    background: rgba(36, 35, 45, 0.75);
    color: var(--muted);
    font-size: 0.98rem;
    font-weight: 600;
    transition: color 0.25s, border-color 0.25s, background-color 0.25s;
  }
  button:hover { color: var(--text); border-color: var(--accent); }
  button[aria-pressed='true'] { color: #fff; background: var(--violet); border-color: var(--accent); }
`;

/* 3D klavye: her teknoloji bir tuş */
const Board = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
  gap: 14px 12px;
  padding: clamp(1rem, 2.5vw, 2rem);
  padding-bottom: calc(clamp(1rem, 2.5vw, 2rem) + 12px);
  border: 1px solid var(--edge);
  border-radius: 28px;
  background: linear-gradient(180deg, rgba(25, 25, 34, 0.94), rgba(17, 17, 22, 0.96));
  box-shadow: 0 60px 100px -50px rgba(0, 0, 0, 0.95), inset 0 1px 0 rgba(255, 255, 255, 0.05);
  transform-style: preserve-3d;

  @media (max-width: 480px) { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px 8px; }
`;

const Key = styled(motion.li)`
  --depth: ${({ $on }) => ($on ? '12px' : '5px')};
  position: relative;
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 0.7rem;
  min-height: 112px;
  padding: 0.75rem 0.35rem;
  border-radius: 16px;
  background: linear-gradient(170deg, ${({ $on }) => ($on ? '#3B3650, #2A2738' : '#24232D, #1F1E27')});
  color: ${({ $on }) => ($on ? 'var(--text)' : '#8E899F')};
  /* Üst üste gölgeler tuşun yan yüzünü oluşturur */
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    0 var(--depth) 0 ${({ $on }) => ($on ? '#4B3A94' : '#17161D')},
    0 calc(var(--depth) + 14px) 26px -8px rgba(0, 0, 0, 0.8);
  transform: translateY(calc(8px - var(--depth)));
  transition: transform 0.35s var(--ease), box-shadow 0.35s var(--ease), color 0.35s, background-color 0.35s;
  text-align: center;

  svg, b { height: 2.1rem; font-size: 2.1rem; color: ${({ $on }) => ($on ? 'var(--accent)' : '#6E6985')}; transition: color 0.35s, filter 0.35s; }
  b { font-family: var(--display); font-size: 1.25rem; line-height: 2.1rem; }
  span { font-size: 0.92rem; font-weight: 700; line-height: 1.2; }

  @media (hover: hover) {
    &:hover {
      --depth: 2px;
      color: #fff;
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.2),
        0 var(--depth) 0 var(--violet),
        0 0 42px -4px rgba(118, 86, 232, 0.85);
      transition-duration: 0.12s;
    }
    &:hover svg, &:hover b { color: #fff; filter: drop-shadow(0 0 12px var(--accent)); }
  }
`;

const Projects = styled.div`
  ${glass}
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  align-items: center;
  gap: 1.5rem;
  margin-top: clamp(3rem, 7vw, 6rem);
  padding: clamp(1.5rem, 4vw, 3.5rem);

  h3 { font-size: clamp(1.4rem, 2.6vw, 2.2rem); }
  p { margin-top: 1rem; color: var(--muted); }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    padding: 1.5rem 0.75rem;
    > div:first-child { padding: 0 0.75rem; }
  }
`;

const Skills = ({ onSelectProject }) => {
    const [active, setActive] = useState(null);
    const keys = skillGroups.flatMap(({ title, items }) => items.map((item) => ({ ...item, group: title })));

    return (
        <Section id="skills" data-scene="skills">
            <Container>
                <SectionTitle text="Yetenekler" />
                <Groups role="group" aria-label="Teknoloji grupları">
                    {[null, ...skillGroups.map(({ title }) => title)].map((title) => (
                        <button key={title ?? 'all'} type="button" aria-pressed={active === title} onClick={() => setActive(title)}>
                            {title ?? 'Tümü'}
                        </button>
                    ))}
                </Groups>
                <Reveal>
                    <Tilt max={5}>
                        <Board>
                            {keys.map(({ name, icon: Icon, group }, i) => (
                                <Key
                                    key={name}
                                    $on={!active || active === group}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: (i % 9) * 0.05, ease }}
                                >
                                    {Icon ? <Icon aria-hidden="true" /> : <b aria-hidden="true">{name.slice(0, 2)}</b>}
                                    <span>{name}</span>
                                </Key>
                            ))}
                        </Board>
                    </Tilt>
                </Reveal>
                <Reveal>
                    <Projects>
                        <div>
                            <h3>Nerede kullandım?</h3>
                            <p>Bir teknoloji seç, hangi projelerimde kullandığımı gör. Bir projeye tıklarsan oraya gidersin.</p>
                        </div>
                        <TechGraph onSelectProject={onSelectProject} />
                    </Projects>
                </Reveal>
            </Container>
        </Section>
    );
};

export default Skills;
