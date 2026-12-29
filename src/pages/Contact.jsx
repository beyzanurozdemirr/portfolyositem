import React from 'react';
import styled from 'styled-components';
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa';
import ContactForm from '../components/ContactForm';
import { Container, Lead, Reveal, Section, SectionTitle, external } from '../components/ui';
import { profile } from '../data/profile';

const Grid = styled(Container)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: start;
  gap: clamp(2.5rem, 6vw, 5rem);

  @media (max-width: 860px) { grid-template-columns: minmax(0, 1fr); }
`;

const Channels = styled.ul`
  margin-top: 2rem;

  li + li { border-top: 1px solid rgba(255, 255, 255, 0.1); }

  a {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.05rem 0;
    font-weight: 600;
    overflow-wrap: anywhere;
    transition: color 0.25s, transform 0.35s var(--ease);
  }
  a:hover { color: var(--sky); transform: translateX(6px); }
  svg { flex-shrink: 0; color: var(--accent); font-size: 1.3rem; }
`;

const channels = [
    { icon: FaEnvelope, label: profile.email, href: `mailto:${profile.email}` },
    { icon: FaPhone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: FaGithub, label: 'GitHub', href: profile.github, ...external },
    { icon: FaLinkedin, label: 'LinkedIn', href: profile.linkedin, ...external },
];

const Contact = () => (
    <Section id="contact">
        <Grid>
            <Reveal>
                <SectionTitle>İletişim</SectionTitle>
                <Lead>
                    Benimle iletişime geçmek için formu doldurabilir ya da iletişim bilgilerim aracılığıyla
                    doğrudan ulaşabilirsiniz.
                </Lead>
                <Channels>
                    {channels.map(({ icon: Icon, label, ...link }) => (
                        <li key={label}><a {...link}><Icon aria-hidden="true" /> {label}</a></li>
                    ))}
                </Channels>
            </Reveal>
            <Reveal delay={0.1}><ContactForm /></Reveal>
        </Grid>
    </Section>
);

export default Contact;
