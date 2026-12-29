import React from 'react';
import styled from 'styled-components';
import { FaExternalLinkAlt, FaGithub, FaLock } from 'react-icons/fa';
import { SecondaryLink, external } from './ui';

/* Geniş ve küçük proje kartlarının ortak parçaları */

export const Shot = styled.img`
  position: absolute;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 0 0 1px var(--edge), 0 26px 50px -18px rgba(3, 2, 8, 0.9);
`;

const TagList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1.25rem 0 1.5rem;

  li {
    padding: 0.2rem 0.75rem;
    border: 1px solid rgba(76, 194, 255, 0.3);
    border-radius: 999px;
    background: rgba(7, 5, 20, 0.5);
    color: var(--sky);
    font-size: 0.85rem;
    font-weight: 500;
  }
`;

export const Tags = ({ items }) => (
    <TagList aria-label="Kullanılan teknolojiler">{items.map((item) => <li key={item}>{item}</li>)}</TagList>
);

const LinkRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  min-height: 48px;
  margin-top: auto;

  > span {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    color: var(--muted);
    font-size: 0.95rem;
  }
  > span svg { color: var(--accent); }
`;

export const ProjectLinks = ({ project: { title, github, liveLink } }) => (
    <LinkRow>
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
            <span><FaLock aria-hidden="true" /> Kaynak kodu özel</span>
        )}
    </LinkRow>
);
