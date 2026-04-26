import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders flow selection buttons', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByRole('heading', { name: /choose a flow/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /customer creation/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /order creation/i })).toBeInTheDocument();
});
