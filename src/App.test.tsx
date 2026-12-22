import { render } from '@testing-library/react';
import App from './App';

test('shows the login page when logged out', () => {
  localStorage.clear();
  const { baseElement } = render(<App />);
  expect(baseElement.textContent).toContain('Pantau gizi balita');
});
