import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders cabinet name', () => {
  render(<App />);
  const element = screen.getAllByText(/Cabinet Adjam/i);
  expect(element.length).toBeGreaterThan(0);
});
