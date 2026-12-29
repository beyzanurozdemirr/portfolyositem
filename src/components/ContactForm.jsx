import React, { useState } from 'react';
import styled from 'styled-components';
import { FaPaperPlane } from 'react-icons/fa';
import { Magnetic, PrimaryButton, glass } from './ui';
import { profile } from '../data/profile';

const Form = styled.form`
  ${glass}
  display: grid;
  gap: 1.25rem;
  padding: clamp(1.4rem, 3vw, 2.25rem);

  h3 { font-size: 1.6rem; }
`;

const Field = styled.label`
  display: grid;
  gap: 0.5rem;
  font-size: 0.95rem;
  font-weight: 600;

  input, textarea {
    width: 100%;
    padding: 0.85rem 1rem;
    border: 1px solid #6F6A86;
    border-radius: 10px;
    background: rgba(17, 17, 22, 0.7);
    font-size: 1rem;
    font-weight: 400;
    transition: border-color 0.25s, box-shadow 0.25s;
  }
  textarea { min-height: 150px; resize: vertical; }

  input:focus, textarea:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(118, 86, 232, 0.35);
  }
`;

const Status = styled.p`
  color: var(--sky);
  font-size: 0.95rem;

  &:empty { display: none; }
  a { text-decoration: underline; text-underline-offset: 3px; overflow-wrap: anywhere; }
`;

const emptyForm = { name: '', email: '', message: '' };

export const buildMailto = ({ name, email, message }) => {
    const subject = encodeURIComponent(`Portföy sitesinden mesaj: ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
};

const ContactForm = () => {
    const [formData, setFormData] = useState(emptyForm);
    const [opened, setOpened] = useState(false);

    const handleChange = ({ target: { name, value } }) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
        setOpened(false);
    };

    // Sitenin sunucusu yok; mesaj, ziyaretçinin kendi e-posta uygulamasında hazır açılır.
    const handleSubmit = (e) => {
        e.preventDefault();
        window.location.href = buildMailto(formData);
        setOpened(true);
    };

    const field = (name) => ({ name, value: formData[name], onChange: handleChange, required: true });

    return (
        <Form onSubmit={handleSubmit}>
            <h3>İletişim Formu</h3>
            <Field>İsim<input type="text" autoComplete="name" {...field('name')} /></Field>
            <Field>E-posta<input type="email" autoComplete="email" {...field('email')} /></Field>
            <Field>Mesaj<textarea {...field('message')} /></Field>
            <Magnetic strength={0.12}>
                <PrimaryButton type="submit" style={{ flex: 1 }}><FaPaperPlane aria-hidden="true" /> E-posta olarak gönder</PrimaryButton>
            </Magnetic>
            <Status role="status">
                {opened && (
                    <>
                        Mesajın e-posta uygulamanda hazır, göndermeyi oradan tamamla. Uygulama açılmadıysa{' '}
                        <a href={`mailto:${profile.email}`}>{profile.email}</a> adresine yazabilirsin.
                    </>
                )}
            </Status>
        </Form>
    );
};

export default ContactForm;
