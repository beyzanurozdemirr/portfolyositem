import React from 'react';
import styled from 'styled-components';
import { ProjectLinks, Shot, Tags } from './ProjectParts';

const Card = styled.article`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid rgba(164, 135, 255, 0.16);
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(25, 19, 58, 0.92), rgba(15, 11, 36, 0.94));
  scroll-margin-top: calc(var(--nav-height) + 1.5rem);
  transition: border-color 0.2s, box-shadow 0.3s;

  @media (hover: hover) {
    &:hover {
      border-color: var(--edge-strong);
      box-shadow: 0 24px 60px -28px rgba(109, 61, 255, 0.9);
    }
  }
`;

const Stage = styled.div`
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background: radial-gradient(80% 90% at 50% 0%, rgba(123, 77, 255, 0.35), transparent 75%), var(--surface);
`;

const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  padding: clamp(1.4rem, 3vw, 2rem);

  h3 { font-size: clamp(1.6rem, 2.6vw, 2rem); }
  p { margin-top: 0.8rem; color: var(--muted); }
`;

/*
 * Dokuz girdinin boş olmayan bütün birleşimleri (511), az girdiliden çok girdiliye sıralı.
 * Her birleşim 3x3'lük küçük bir kare; dolu noktalar kullanılan girdiler.
 */
const bitCount = (n) => n.toString(2).replace(/0/g, '').length;
const maskPath = Array.from({ length: 511 }, (_, i) => i + 1)
    .sort((a, b) => bitCount(a) - bitCount(b) || a - b)
    .map((mask, i) => {
        const x = 2.5 + (i % 32) * 4;
        const y = 9.5 + Math.floor(i / 32) * 4;
        return Array.from({ length: 9 }, (_unused, bit) =>
            (mask >> bit) & 1 ? `M${x + (bit % 3)} ${y + Math.floor(bit / 3)}h.8v.8h-.8z` : '').join('');
    })
    .join('');

const FeatureMasksIllustration = () => (
    <svg viewBox="0 0 132 82" width="100%" height="100%" aria-hidden="true">
        <defs>
            <linearGradient id="maskColor" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#4CC2FF" />
                <stop offset="1" stopColor="#A487FF" />
            </linearGradient>
        </defs>
        <path d={maskPath} fill="url(#maskColor)" />
    </svg>
);

const illustrations = { featureMasks: FeatureMasksIllustration };

const ProjectCard = ({ project }) => {
    const { id, title, description, caption, techStack, images = [], illustration } = project;
    const Illustration = illustrations[illustration];

    return (
        <Card id={id} tabIndex={-1}>
            <Stage>
                {Illustration && <Illustration />}
                {images.map(({ span = 84, alt, ...image }) => (
                    <Shot
                        key={image.src}
                        {...image}
                        alt={alt}
                        style={{ width: `${span}%`, left: `${(100 - span) / 2}%`, top: '50%', transform: 'translateY(-50%)' }}
                        loading="lazy"
                    />
                ))}
            </Stage>
            <Body>
                <h3>{title}</h3>
                <p>{description}</p>
                {caption && <p>{caption}</p>}
                <Tags items={techStack} />
                <ProjectLinks project={project} />
            </Body>
        </Card>
    );
};

export default ProjectCard;
