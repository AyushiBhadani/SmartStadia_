// @vitest-environment jsdom
import { describe, test, expect } from 'vitest';
import { render } from '@testing-library/react';
import React from 'react';
import Login from './Login';

describe('Login Component', () => {
  test('renders without crashing', () => {
    const { container } = render(<Login onLogin={() => {}} />);
    expect(container).toBeDefined();
  });
});


