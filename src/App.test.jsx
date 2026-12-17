import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from './App.jsx';

let osDark;
let osListeners;

beforeEach(() => {
  localStorage.clear();
  osDark = false;
  osListeners = [];
  window.matchMedia = vi.fn(() => ({
    get matches() {
      return osDark;
    },
    addEventListener: (_, fn) => osListeners.push(fn),
    removeEventListener: () => {},
  }));
});
afterEach(() => {
  cleanup();
  delete document.documentElement.dataset.theme;
});

function add(title) {
  fireEvent.change(screen.getByLabelText('New task'), { target: { value: title } });
  fireEvent.click(screen.getByRole('button', { name: 'Add' }));
}

test('adds a task and ignores blank titles', () => {
  render(<App />);
  add('Write docs');
  add('   ');
  expect(screen.getAllByRole('listitem')).toHaveLength(1);
  expect(screen.getByText('Write docs')).toBeTruthy();
});

test('completes a task and updates the remaining count', () => {
  render(<App />);
  add('Write docs');
  expect(screen.getByText('1 task left')).toBeTruthy();
  fireEvent.click(screen.getByLabelText('Write docs'));
  expect(screen.getByText('0 tasks left')).toBeTruthy();
});

test('deletes a task', () => {
  render(<App />);
  add('Write docs');
  fireEvent.click(screen.getByRole('button', { name: 'Delete Write docs' }));
  expect(screen.queryByText('Write docs')).toBeNull();
});

test('filters by active and completed', () => {
  render(<App />);
  add('Write docs');
  add('Fix bug');
  fireEvent.click(screen.getByLabelText('Write docs'));

  fireEvent.click(screen.getByRole('button', { name: 'active' }));
  expect(screen.queryByText('Write docs')).toBeNull();
  expect(screen.getByText('Fix bug')).toBeTruthy();

  fireEvent.click(screen.getByRole('button', { name: 'completed' }));
  expect(screen.getByText('Write docs')).toBeTruthy();
  expect(screen.queryByText('Fix bug')).toBeNull();
});

test('keeps tasks after a reload', () => {
  const { unmount } = render(<App />);
  add('Write docs');
  unmount();
  render(<App />);
  expect(screen.getByText('Write docs')).toBeTruthy();
});

const theme = () => document.documentElement.dataset.theme;
const toggle = (to) => fireEvent.click(screen.getByRole('button', { name: `Switch to ${to} theme` }));

test('starts light when the OS has no dark preference', () => {
  render(<App />);
  expect(theme()).toBe('light');
});

test('starts dark when the OS prefers dark', () => {
  osDark = true;
  render(<App />);
  expect(theme()).toBe('dark');
});

test('starts light when the OS preference is unavailable', () => {
  window.matchMedia = undefined;
  render(<App />);
  expect(theme()).toBe('light');
});

test('switches between light and dark', () => {
  render(<App />);
  toggle('dark');
  expect(theme()).toBe('dark');
  toggle('light');
  expect(theme()).toBe('light');
});

test('keeps the chosen theme after a reload', () => {
  const { unmount } = render(<App />);
  toggle('dark');
  unmount();
  render(<App />);
  expect(theme()).toBe('dark');
});

test('a saved choice beats the OS setting', () => {
  localStorage.setItem('task-board.theme', 'light');
  osDark = true;
  render(<App />);
  expect(theme()).toBe('light');
});

test('ignores a bad saved value', () => {
  localStorage.setItem('task-board.theme', 'purple');
  osDark = true;
  render(<App />);
  expect(theme()).toBe('dark');
});

test('ignores OS changes while the app is open', () => {
  const { unmount } = render(<App />);
  osDark = true;
  osListeners.forEach((fn) => fn());
  expect(theme()).toBe('light');
  unmount();
  render(<App />);
  expect(theme()).toBe('dark');
});
