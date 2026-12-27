import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { buildMailto } from './components/ContactForm';
import { profile } from './data/profile';
import { projects } from './data/projects';

test('isim ve bütün bölümler görünür', () => {
  const { container } = render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: profile.name })).toBeInTheDocument();
  ['home', 'about', 'skills', 'projects', 'contact'].forEach((id) => {
    expect(container.querySelectorAll(`#${id}`)).toHaveLength(1);
  });
});

test('gizli projeler düğmeyle açılır ve kapanır', () => {
  render(<App />);
  const hidden = projects.find((p) => !p.featured);
  const heading = () => screen.queryByRole('heading', { name: hidden.title });
  expect(heading()).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Daha Fazla Göster' }));
  expect(heading()).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Daha Az Göster' }));
  expect(heading()).toBeNull();
});

test('form, girilen bilgilerle bir e-posta hazırlar', () => {
  const link = buildMailto({ name: 'Ada', email: 'ada@example.com', message: 'Merhaba & selam' });
  expect(link.startsWith(`mailto:${profile.email}?`)).toBe(true);
  expect(decodeURIComponent(link)).toContain('Merhaba & selam');
});
