// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

jest.mock('lenis', () => class {});
jest.mock('./scene/createScene', () => ({ createScene: () => { throw new Error('WebGL yok'); } }));

// jsdom'da bulunmayan tarayıcı özellikleri
window.IntersectionObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
Element.prototype.scrollIntoView = () => {};
