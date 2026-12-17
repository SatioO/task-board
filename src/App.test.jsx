import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test } from 'vitest';
import App from './App.jsx';

beforeEach(() => localStorage.clear());
afterEach(cleanup);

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
