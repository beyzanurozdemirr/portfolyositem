import React from 'react';
import styled, { css } from 'styled-components';
import { FaExternalLinkAlt, FaGithub, FaLock } from 'react-icons/fa';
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

// Tek görsel ortalanır; iki görselde ilki önde, ikincisi arkada durur
const shotStyle = (index, count, span = 84) => {
    if (count === 1) return { width: `${span}%`, left: `${(100 - span) / 2}%`, top: '50%', transform: 'translateY(-50%)' };
    return index === 0
        ? { width: '78%', right: '-6%', bottom: '-7%', zIndex: 1 }
        : { width: '74%', left: '5%', top: '7%' };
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
      grid-template-columns: ${({ $flipped }) => ($flipped ? 'minmax(0, 7fr) minmax(0, 5fr)' : 'minmax(0, 5fr) minmax(0, 7fr)')};

      ${Stage} {
        order: ${({ $flipped }) => ($flipped ? 0 : 2)};
        aspect-ratio: 7 / 5;
        border-radius: ${({ $flipped }) => ($flipped ? '19px 0 0 19px' : '0 19px 19px 0')};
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
  padding: clamp(1.4rem, 3vw, ${({ $large }) => ($large ? '2.5rem' : '2rem')});

  h3 {
    font-size: ${({ $large }) => ($large ? 'clamp(1.6rem, 2.9vw, 2.2rem)' : 'clamp(1.35rem, 2.2vw, 1.6rem)')};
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

const PrivateNote = styled.p`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 48px;
  margin: 0 !important;
  font-size: 0.95rem;

  svg { color: var(--accent); }
`;

const FeatureMasksIllustration = () => (
    <svg viewBox="0 0 132 82" width="100%" height="100%" aria-hidden="true">
        <path d={maskPath} fill="#C4B5FD" />
    </svg>
);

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

const illustrations = { featureMasks: FeatureMasksIllustration };

const ProjectCard = ({ project, flipped = false }) => {
    const { id, title, description, techStack, github, liveLink, images = [], illustration, caption, large } = project;
    const Illustration = illustrations[illustration];

    return (
        <Card id={id} $large={large} $flipped={flipped} tabIndex={-1}>
            <Stage>
                <Shots>
                    {Illustration && <Illustration />}
                    {images.map(({ span, alt, ...image }, i) => (
                        <Shot key={image.src} {...image} alt={alt} style={shotStyle(i, images.length, span)} loading="lazy" />
                    ))}
                </Shots>
            </Stage>
            <Body $large={large}>
                <h3>{title}</h3>
                <p>{description}</p>
                {caption && <p>{caption}</p>}
                <Tags aria-label="Kullanılan teknolojiler">
                    {techStack.map((tech) => <li key={tech}>{tech}</li>)}
                </Tags>
                <Links $large={large}>
                    {liveLink && (
                        <SecondaryLink href={liveLink} aria-label={`${title}, canlı`} {...external}>
                            <FaExternalLinkAlt aria-hidden="true" /> Canlı
                        </SecondaryLink>
                    )}
                    {github ? (
                        <SecondaryLink href={github} aria-label={`${title}, GitHub`} {...external}>
                            <FaGithub aria-hidden="true" /> GitHub
                        </SecondaryLink>
                    ) : (
                        <PrivateNote><FaLock aria-hidden="true" /> Kaynak kodu özel</PrivateNote>
                    )}
                </Links>
            </Body>
        </Card>
    );
};

export default ProjectCard;
