import { StrictMode } from 'react';
import App from './App';
import { createRoot } from 'react-dom/client';

console.log('mocks:', import.meta.env.VITE_ENABLE_MOCKS, 'base:', import.meta.env.VITE_API_BASE_URL);

async function enableMocking() {
  if (import.meta.env.VITE_ENABLE_MOCKS !== 'true') return;
  const { worker } = await import('./mocks/browser');
  await worker.start({ onUnhandledRequest: 'bypass' });
}

enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});