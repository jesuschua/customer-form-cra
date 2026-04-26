import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders flow selection buttons', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /choose a flow/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /customer creation/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /order creation/i })).toBeInTheDocument();
});
