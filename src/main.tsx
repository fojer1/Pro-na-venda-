import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

declare global {
  interface Window {
    __PRO_NA_VENDA_MOUNTED__?: boolean;
    __PRO_NA_VENDA_SHOW_FATAL__?: (message: string) => void;
  }
}

function renderBootstrapFallback(reason: string) {
  const rootEl = document.getElementById('root');
  if (!rootEl) return;

  rootEl.innerHTML = '';

  const wrapper = document.createElement('div');
  wrapper.style.cssText =
    'min-height:100vh;display:flex;align-items:center;justify-content:center;background:#071327;padding:16px;font-family:system-ui,-apple-system,sans-serif;color:#fff;';

  const card = document.createElement('div');
  card.style.cssText =
    'max-width:520px;width:100%;background:#0B1D3A;border:1px solid rgba(212,175,55,0.45);border-radius:16px;padding:28px;box-shadow:0 20px 50px rgba(0,0,0,0.45);';

  const title = document.createElement('h1');
  title.textContent = 'Não foi possível iniciar o PRO NA VENDA';
  title.style.cssText = 'margin:0 0 10px;font-size:20px;font-weight:700;color:#F3D56B;';

  const body = document.createElement('p');
  body.textContent = reason;
  body.style.cssText =
    'margin:0 0 20px;font-size:14px;line-height:1.55;color:#cbd5e1;';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = 'Recarregar página';
  btn.style.cssText =
    'background:#D4AF37;color:#071327;border:none;border-radius:10px;padding:12px 20px;font-size:14px;font-weight:700;cursor:pointer;';
  btn.onclick = () => window.location.reload();

  card.appendChild(title);
  card.appendChild(body);
  card.appendChild(btn);
  wrapper.appendChild(card);
  rootEl.appendChild(wrapper);
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error('Elemento #root não encontrado no HTML.');
} else {
  try {
    createRoot(rootElement).render(
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    );
    window.__PRO_NA_VENDA_MOUNTED__ = true;
  } catch (err) {
    const reason =
      err instanceof Error
        ? err.message
        : 'Ocorreu uma falha inesperada ao carregar a interface.';
    renderBootstrapFallback(reason);
  }
}
