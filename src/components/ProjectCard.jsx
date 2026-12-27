import React from 'react';
import styled, { css } from 'styled-components';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { SecondaryLink, external, glass, glassHover } from './ui';

const Stage = styled.div`
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  border-radius: 19px 19px 0 0;
  background:
    radial-gradient(90% 90% at 75% 0%, rgba(139, 92, 246, 0.42), transparent 70%),
    var(--bg-soft);
`;

const Shots = styled.div`
  position: absolute;
  inset: 0;
  transition: transform 0.7s var(--ease);
`;

const Shot = styled.img`
  position: absolute;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 0 0 1px rgba(21, 21, 29, 0.4), 0 26px 50px -18px rgba(5, 3, 18, 0.85);
`;

// Görselin sahnedeki yeri, oranına ve kaç görsel olduğuna göre seçilir
const shotStyle = (index, count, { width, height }) => {
    if (count === 1) {
        return width / height > 2
            ? { width: '88%', left: '6%', top: '50%', transform: 'translateY(-50%)' }
            : { width: '74%', left: '13%', top: '50%', transform: 'translateY(-50%)' };
    }
    return index === 0
        ? { width: '48%', right: '7%', top: '9%', zIndex: 1 }
        : { width: '46%', left: '6%', top: '24%' };
};

const Card = styled.article`
  ${glass}
  ${glassHover}
  display: flex;
  flex-direction: column;
  height: 100%;
  scroll-margin-top: calc(var(--nav-height) + 1.5rem);

  @media (hover: hover) {
    &:hover ${Shots} { transform: scale(1.035); }
  }

  ${({ $large }) => $large && css`
    @media (min-width: 861px) {
      display: grid;
      grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);

      ${Stage} {
        order: 2;
        aspect-ratio: auto;
        min-height: 440px;
        border-radius: 0 19px 19px 0;
      }
    }
  `}
`;

const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  justify-content: ${({ $large }) => ($large ? 'center' : 'flex-start')};
  padding: clamp(1.4rem, 3vw, ${({ $large }) => ($large ? '3rem' : '2rem')});

  h3 {
    font-size: ${({ $large }) => ($large ? 'clamp(1.6rem, 3.2vw, 2.4rem)' : 'clamp(1.35rem, 2.2vw, 1.6rem)')};
    font-weight: 700;
  }
  p { margin-top: 0.8rem; color: var(--muted); }
`;

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1.25rem 0 1.5rem;

  li {
    padding: 0.25rem 0.7rem;
    border-radius: 7px;
    background: rgba(139, 92, 246, 0.16);
    color: var(--accent-soft);
    font-size: 0.875rem;
    font-weight: 500;
  }
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: ${({ $large }) => ($large ? 0 : 'auto')};
`;

/* Çizim: ekran görüntüsü olmayan Pong projesi için */
const PongIllustration = () => (
    <svg viewBox="0 0 320 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <line x1="160" y1="0" x2="160" y2="200" stroke="#C4B5FD" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="8 8" />
        <rect x="34" y="92" width="8" height="52" rx="2" fill="#F8FAFC" />
        <rect x="278" y="46" width="8" height="52" rx="2" fill="#F8FAFC" />
        <path d="M42 118 L128 170 L262 78" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeOpacity="0.55" />
        <circle cx="262" cy="78" r="13" fill="#8B5CF6" fillOpacity="0.35" />
        <circle cx="262" cy="78" r="6" fill="#C4B5FD" />
    </svg>
);

const illustrations = { pong: PongIllustration };

const ProjectCard = ({ project, large = false }) => {
    const { id, title, description, techStack, github, liveLink, images = [], illustration } = project;
    const Illustration = illustrations[illustration];

    return (
        <Card id={id} $large={large} tabIndex={-1}>
            <Stage>
                <Shots>
                    {Illustration && <Illustration />}
                    {images.map((image, i) => (
                        <Shot key={image.src} {...image} alt={image.alt} style={shotStyle(i, images.length, image)} loading="lazy" />
                    ))}
                </Shots>
            </Stage>
            <Body $large={large}>
                <h3>{title}</h3>
                <p>{description}</p>
                <Tags aria-label="Kullanılan teknolojiler">
                    {techStack.map((tech) => <li key={tech}>{tech}</li>)}
                </Tags>
                <Links $large={large}>
                    <SecondaryLink href={github} aria-label={`${title}, GitHub`} {...external}>
                        <FaGithub aria-hidden="true" /> GitHub
                    </SecondaryLink>
                    {liveLink && (
                        <SecondaryLink href={liveLink} aria-label={`${title}, canlı`} {...external}>
                            <FaExternalLinkAlt aria-hidden="true" /> Canlı
                        </SecondaryLink>
                    )}
                </Links>
            </Body>
        </Card>
    );
};

export default ProjectCard;
