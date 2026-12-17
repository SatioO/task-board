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
  vi.useRealTimers();
  delete document.documentElement.dataset.theme;
});

function add(title, dueDate = '') {
  fireEvent.change(screen.getByLabelText('New task'), { target: { value: title } });
  fireEvent.change(screen.getByLabelText('Due date'), { target: { value: dueDate } });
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

const dueText = () => screen.queryByText(/^Due /)?.textContent;
const jan5 = `Due ${new Date(2027, 0, 5).toLocaleDateString(undefined, { dateStyle: 'medium' })}`;

test('adds a task with a due date and clears the form', () => {
  render(<App />);
  add('Write docs', '2027-01-05');
  expect(dueText()).toBe(jan5);
  expect(screen.getByLabelText('New task').value).toBe('');
  expect(screen.getByLabelText('Due date').value).toBe('');
});

test('adds a task without a due date', () => {
  render(<App />);
  add('Write docs');
  expect(screen.getByText('Write docs')).toBeTruthy();
  expect(dueText()).toBeUndefined();
});

test('keeps the chosen due date when the title is blank', () => {
  render(<App />);
  add('   ', '2027-01-05');
  expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  expect(screen.getByLabelText('Due date').value).toBe('2027-01-05');
});

test('still shows the due date on a completed task', () => {
  render(<App />);
  add('Write docs', '2027-01-05');
  fireEvent.click(screen.getByLabelText('Write docs'));
  expect(dueText()).toBe(jan5);
});

test('keeps the due date after a reload', () => {
  const { unmount } = render(<App />);
  add('Write docs', '2027-01-05');
  unmount();
  render(<App />);
  expect(dueText()).toBe(jan5);
});

test('loads tasks saved before due dates existed', () => {
  const saved = [
    { id: '1', title: 'Write docs', completed: true },
    { id: '2', title: 'Fix bug', completed: false },
  ];
  localStorage.setItem('task-board.tasks', JSON.stringify(saved));
  render(<App />);
  expect(screen.getByLabelText('Write docs').checked).toBe(true);
  expect(screen.getByLabelText('Fix bug').checked).toBe(false);
  expect(dueText()).toBeUndefined();
  expect(screen.queryByText('Overdue')).toBeNull();
});

// Fixes today as 5 January 2027, at the given local time.
function setTime(hours, minutes) {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(2027, 0, 5, hours, minutes) });
}
const overdue = () => screen.queryByText('Overdue') !== null;

test.each([
  ['due yesterday', '2027-01-04', true],
  ['due last year', '2026-12-31', true],
  ['due today', '2027-01-05', false],
  ['due tomorrow', '2027-01-06', false],
  ['with no due date', '', false],
])('a task %s: overdue early and late in the day', (_, dueDate, expected) => {
  setTime(0, 30);
  const { unmount } = render(<App />);
  add('Write docs', dueDate);
  expect(overdue()).toBe(expected);
  unmount();

  setTime(23, 30);
  render(<App />);
  expect(overdue()).toBe(expected);
});

test('completing a late task removes the overdue mark and reopening restores it', () => {
  setTime(12, 0);
  render(<App />);
  add('Write docs', '2027-01-04');
  fireEvent.click(screen.getByLabelText('Write docs'));
  expect(overdue()).toBe(false);
  fireEvent.click(screen.getByLabelText('Write docs'));
  expect(overdue()).toBe(true);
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
