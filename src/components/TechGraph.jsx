import React, { useEffect, useMemo, useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { projects } from '../data/projects';

/*
 * Kullanılan teknolojileri projelere bağlayan küçük bir ağ.
 * Tamamı data/projects.js içindeki graph alanlarından üretilir.
 */

const LEFT = 30; // teknoloji sütununun x konumu (%)
const RIGHT = 60; // proje sütununun x konumu (%)

const average = (values) => values.reduce((sum, n) => sum + n, 0) / values.length;
const spread = (index, count) => ((index + 0.5) / count) * 100;

// Çizgiler olabildiğince az kesişsin diye iki sütunu da komşularının ortalamasına göre sıralar.
const buildGraph = () => {
    let techs = [...new Set(projects.flatMap((p) => p.graph))];
    let items = [...projects];
    for (let i = 0; i < 6; i += 1) {
        const order = techs;
        items = [...items].sort((a, b) =>
            average(a.graph.map((t) => order.indexOf(t))) - average(b.graph.map((t) => order.indexOf(t))));
        const itemOrder = items;
        const rank = (t) => average(itemOrder.flatMap((p, n) => (p.graph.includes(t) ? [n] : [])));
        techs = [...techs].sort((a, b) => rank(a) - rank(b));
    }
    const edges = items.flatMap((project, p) =>
        project.graph.map((tech) => ({
            tech,
            project: project.id,
            y1: spread(techs.indexOf(tech), techs.length),
            y2: spread(p, items.length),
        })));
    return { techs, items, edges };
};

const Wrap = styled.div`
  position: relative;
  width: 100%;
  height: clamp(350px, 38vw, 450px);
`;

const flow = keyframes`
  from { stroke-dashoffset: 1.12; }
  to   { stroke-dashoffset: -0.12; }
`;

const draw = keyframes`
  from { stroke-dashoffset: 1; }
  to   { stroke-dashoffset: 0; }
`;

const Edges = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;

  path { fill: none; }
`;

const Edge = styled.path`
  stroke: ${({ $state }) => ($state === 'on' ? 'var(--accent-soft)' : 'var(--accent)')};
  stroke-width: ${({ $state }) => ($state === 'on' ? 2 : 1.25)};
  opacity: ${({ $state }) => ({ on: 1, off: 0.12, idle: 0.5 }[$state])};
  transition: opacity 0.3s, stroke 0.3s;
`;

const node = css`
  position: absolute;
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-height: 40px;
  transform: translateY(-50%);
  border-radius: 8px;
  font-size: clamp(0.8rem, 1.15vw, 0.95rem);
  line-height: 1.25;
  text-align: left;
  opacity: ${({ $state }) => ($state === 'off' ? 0.35 : 1)};
  transition: opacity 0.3s, color 0.3s;

  &::${({ $side }) => ($side === 'left' ? 'after' : 'before')} {
    content: '';
    flex-shrink: 0;
    width: 11px;
    height: 11px;
    border-radius: ${({ $side }) => ($side === 'left' ? '50%' : '3px')};
    background: ${({ $side }) => ($side === 'left' ? 'var(--accent)' : 'var(--accent-soft)')};
    box-shadow: 0 0 0 5px rgba(139, 92, 246, ${({ $state }) => ($state === 'on' ? 0.38 : 0.16)});
    transition: box-shadow 0.3s;
  }
`;

const TechNode = styled.button`
  ${node}
  right: calc(${100 - LEFT}% - 5.5px);
  color: ${({ $state }) => ($state === 'on' ? 'var(--accent-soft)' : 'var(--muted)')};
  font-weight: 500;
`;

const ProjectNode = styled.a`
  ${node}
  left: calc(${RIGHT}% - 5.5px);
  right: 0;
  color: var(--text);
  font-weight: 600;
`;

const Pulse = styled.path`
  stroke: var(--text);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 0.06 1.2;
  stroke-dashoffset: 1.12;
  opacity: 0.75;
  animation: ${flow} 5.5s linear infinite;
  animation-delay: ${({ $delay }) => $delay}s;

  @media (prefers-reduced-motion: reduce) { display: none; }
`;

const DrawnGroup = styled.g`
  path {
    stroke-dasharray: 1;
    animation: ${draw} 1.4s var(--ease) both 0.35s;
  }
`;

const TechGraph = ({ onSelectProject }) => {
    const { techs, items, edges } = useMemo(buildGraph, []);
    const [focus, setFocus] = useState(null); // { type: 'tech' | 'project', id }

    const wrap = useRef(null);
    const [size, setSize] = useState({ width: 0, height: 0 });

    // Çizgiler gerçek piksel ölçüsüyle çizilir; böylece her ekran boyutunda düğümlere tam oturur
    useEffect(() => {
        const measure = () => {
            const { offsetWidth: width, offsetHeight: height } = wrap.current;
            setSize({ width, height });
        };
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, []);

    const edgeState = (edge) => {
        if (!focus) return 'idle';
        return edge[focus.type] === focus.id ? 'on' : 'off';
    };
    const nodeState = (type, id) => {
        if (!focus) return 'idle';
        if (focus.type === type) return focus.id === id ? 'on' : 'off';
        return edges.some((e) => e[type] === id && e[focus.type] === focus.id) ? 'on' : 'off';
    };
    const focusProps = (type, id) => ({
        $state: nodeState(type, id),
        onPointerEnter: (e) => e.pointerType === 'mouse' && setFocus({ type, id }),
        onPointerLeave: (e) => e.pointerType === 'mouse' && setFocus(null),
        onFocus: () => setFocus({ type, id }),
        onBlur: () => setFocus(null),
    });

    const path = ({ y1, y2 }) => {
        const x = (percent) => ((percent / 100) * size.width).toFixed(1);
        const y = (percent) => ((percent / 100) * size.height).toFixed(1);
        const mid = x((LEFT + RIGHT) / 2);
        return `M${x(LEFT)} ${y(y1)} C${mid} ${y(y1)} ${mid} ${y(y2)} ${x(RIGHT)} ${y(y2)}`;
    };

    return (
        <Wrap ref={wrap} role="group" aria-label="Teknolojiler ve kullanıldıkları projeler">
            <Edges aria-hidden="true">
                <DrawnGroup>
                    {edges.map((edge) => (
                        <Edge key={edge.tech + edge.project} d={path(edge)} pathLength="1" $state={edgeState(edge)} />
                    ))}
                </DrawnGroup>
                {!focus && edges.map((edge, i) => (
                    <Pulse key={edge.tech + edge.project} d={path(edge)} pathLength="1" $delay={1.8 + ((i * 1.7) % 5.5)} />
                ))}
            </Edges>
            {techs.map((tech, i) => (
                <TechNode
                    key={tech}
                    type="button"
                    $side="left"
                    style={{ top: `${spread(i, techs.length)}%` }}
                    aria-label={`${tech}: ${items.filter((p) => p.graph.includes(tech)).map((p) => p.title).join(', ')}`}
                    {...focusProps('tech', tech)}
                    onClick={() => setFocus({ type: 'tech', id: tech })}
                >
                    {tech}
                </TechNode>
            ))}
            {items.map((project, i) => (
                <ProjectNode
                    key={project.id}
                    href={`#${project.id}`}
                    $side="right"
                    style={{ top: `${spread(i, items.length)}%` }}
                    {...focusProps('project', project.id)}
                    aria-label={project.title}
                    onClick={(e) => {
                        e.preventDefault();
                        onSelectProject(project.id);
                    }}
                >
                    {project.shortTitle}
                </ProjectNode>
            ))}
        </Wrap>
    );
};

export default TechGraph;
