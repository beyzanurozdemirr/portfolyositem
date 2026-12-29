import React from 'react';
import styled from 'styled-components';
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa';
import ContactForm from '../components/ContactForm';
import { Container, IconLink, Magnetic, Reveal, RisingText, Section, external } from '../components/ui';
import { profile } from '../data/profile';

const Closing = styled(Section)`
  overflow: clip;
  padding-bottom: clamp(4rem, 8vw, 7rem);

  /* Sayfanın sonunda yükselen mor ışık */
  &::before {
    content: '';
    position: absolute;
    inset: auto -10% -45% -10%;
    height: 90%;
    z-index: -1;
    background: radial-gradient(50% 50% at 50% 60%, rgba(118, 86, 232, 0.5), transparent 70%);
  }
`;

const Message = styled(RisingText)`
  max-width: 9ch;
  font-size: clamp(2.8rem, 9.4vw, 8.6rem);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.055em;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: start;
  gap: clamp(2.5rem, 6vw, 6rem);
  margin-top: clamp(3rem, 7vw, 6rem);

  @media (max-width: 900px) { grid-template-columns: minmax(0, 1fr); }
`;

const Lead = styled.p`
  max-width: 44ch;
  font-size: clamp(1.05rem, 1.4vw, 1.2rem);
`;

const Direct = styled.ul`
  margin: 2rem 0;

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.55rem 0;
    font-size: clamp(1.05rem, 1.7vw, 1.4rem);
    font-weight: 700;
    overflow-wrap: anywhere;
    background: linear-gradient(var(--accent), var(--accent)) 0 100% / 0 2px no-repeat;
    transition: background-size 0.5s var(--ease);
  }
  a:hover { background-size: 100% 2px; }
  svg { flex-shrink: 0; color: var(--accent); }
`;

const Social = styled.div`
  display: flex;
  gap: 0.75rem;
`;

const Contact = () => (
    <Closing id="contact" data-scene="contact">
        <Container>
            <Message text="Bir fikrin mi var? Konuşalım." />
            <Grid>
                <Reveal from="left">
                    <Lead>
                        Benimle iletişime geçmek için formu doldurabilir ya da iletişim bilgilerim aracılığıyla
                        doğrudan ulaşabilirsiniz.
                    </Lead>
                    <Direct>
                        <li><a href={`mailto:${profile.email}`}><FaEnvelope aria-hidden="true" /> {profile.email}</a></li>
                        <li><a href={`tel:${profile.phone.replace(/\s/g, '')}`}><FaPhone aria-hidden="true" /> {profile.phone}</a></li>
                    </Direct>
                    <Social>
                        <Magnetic><IconLink href={profile.github} aria-label="GitHub" {...external}><FaGithub /></IconLink></Magnetic>
                        <Magnetic><IconLink href={profile.linkedin} aria-label="LinkedIn" {...external}><FaLinkedin /></IconLink></Magnetic>
                    </Social>
                </Reveal>
                <Reveal from="right"><ContactForm /></Reveal>
            </Grid>
        </Container>
    </Closing>
);

export default Contact;
