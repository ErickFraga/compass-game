import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './styles/globals.css'
import { createSocket } from './sockets/socket'
import { useGameStore } from './store/useGameStore'

// Configurar socket e store
const socket = createSocket();
const store = useGameStore.getState();
store.connect(socket);

// Tentar resumir sessão anterior
(async () => {
  const resumed = await store.resume();
  if (resumed) {
    // Se conseguiu resumir, redirecionar para lobby
    window.location.href = '/lobby';
  }
})();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
