import { render } from '@testing-library/react';
import App from './App';

test('renders ThermoMur dashboard', () => {
  const { container } = render(<App />);
  expect(container).toBeTruthy();
});
