import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import AnimatedSkills from '../components/AnimatedSkills';
import { Container, Reveal, Section, SectionTitle, glass, glassHover } from '../components/ui';
import { skillGroups } from '../data/skills';

const Groups = styled.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 1.25rem;
  margin: clamp(2rem, 4vw, 3.5rem) 0 1.25rem;

  > div { grid-column: span 2; }
  > div[data-wide='true'] { grid-column: span 3; }

  @media (max-width: 860px) {
    > div[data-wide='true'] { grid-column: 1 / -1; }
  }
  @media (max-width: 700px) {
    > div { grid-column: 1 / -1; }
  }
`;

const Group = styled.article`
  ${glass}
  ${glassHover}
  height: 100%;
  padding: clamp(1.4rem, 2.5vw, 1.9rem);

  h3 { font-size: 1.15rem; font-weight: 700; }
`;

const Items = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 1.25rem;
`;

const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.55rem 0.9rem;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: rgba(21, 21, 29, 0.55);
  font-size: 0.95rem;
  font-weight: 500;

  svg { color: var(--accent-soft); font-size: 1.25rem; }
`;

const LevelItem = styled.li`
  flex: 1 0 100%;
  display: grid;
  grid-template-columns: 1.5rem 6rem 1fr;
  align-items: center;
  gap: 0.75rem;
  padding: 0.45rem 0;
  font-weight: 600;

  svg { color: var(--accent-soft); font-size: 1.5rem; }
`;

const Track = styled(motion.div)`
  height: 6px;
  overflow: hidden;
  border-radius: 6px;
  background: var(--line);
`;

const Fill = styled(motion.div)`
  height: 100%;
  border-radius: 6px;
  background: linear-gradient(90deg, var(--accent), var(--accent-soft));
  transform-origin: left;
`;

const Skill = ({ name, icon: Icon, level }) =>
    level ? (
        <LevelItem>
            <Icon aria-hidden="true" />
            {name}
            <Track
                role="img"
                aria-label={`Seviye: yüzde ${level}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                <Fill
                    style={{ width: `${level}%` }}
                    variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
                    transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                />
            </Track>
        </LevelItem>
    ) : (
        <Item><Icon aria-hidden="true" /> {name}</Item>
    );

const Skills = () => (
    <Section id="skills">
        <Container>
            <Reveal><SectionTitle>Yetenekler</SectionTitle></Reveal>
            <Groups>
                {skillGroups.map(({ title, items, wide }) => (
                    <Reveal key={title} data-wide={Boolean(wide)}>
                        <Group>
                            <h3>{title}</h3>
                            <Items>{items.map((item) => <Skill key={item.name} {...item} />)}</Items>
                        </Group>
                    </Reveal>
                ))}
            </Groups>
            <AnimatedSkills />
        </Container>
    </Section>
);

export default Skills;
