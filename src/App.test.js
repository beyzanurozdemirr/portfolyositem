import { render, screen } from '@testing-library/react';
import App from './App';
import { buildMailto } from './components/ContactForm';
import { profile } from './data/profile';
import { projects } from './data/projects';

test('isim ve bütün bölümler görünür', () => {
  const { container } = render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: profile.name })).toBeInTheDocument();
  ['home', 'about', 'skills', 'projects', 'timeline', 'contact'].forEach((id) => {
    expect(container.querySelectorAll(`#${id}`)).toHaveLength(1);
  });
});

test('her proje görünür ve yalnızca açık depolar GitHub bağlantısı verir', () => {
  render(<App />);
  projects.forEach(({ title, github }) => {
    expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    const link = screen.queryByRole('link', { name: `${title}, GitHub` });
    if (github) expect(link).toHaveAttribute('href', github);
    else expect(link).toBeNull();
  });
});

test('form, girilen bilgilerle bir e-posta hazırlar', () => {
  const link = buildMailto({ name: 'Ada', email: 'ada@example.com', message: 'Merhaba & selam' });
  expect(link.startsWith(`mailto:${profile.email}?`)).toBe(true);
  expect(decodeURIComponent(link)).toContain('Merhaba & selam');
});
