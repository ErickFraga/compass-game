import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { createSocket } from '../sockets/socket';
import { useGameStore } from '../store/useGameStore';

export const AppInitializer: React.FC = () => {
  const navigate = useNavigate();
  const { connect, resume, isConnected } = useGameStore();
  const hasInitialized = useRef(false);
  const hasTriedResume = useRef(false);

  useEffect(() => {
    // Configurar socket apenas uma vez
    if (hasInitialized.current) return;

    const socket = createSocket();
    connect(socket);
    hasInitialized.current = true;
  }, [connect]);

  useEffect(() => {
    // Tentar resumir sessão apenas quando o socket estiver conectado e apenas uma vez
    if (!isConnected || hasTriedResume.current) return;

    const tryResume = async () => {
      try {
        hasTriedResume.current = true;
        const resumed = await resume();
        if (resumed?.sessionCode) {
          // Usar navigate em vez de window.location.href para evitar reload
          navigate(`/lobby/${resumed.sessionCode}`, { replace: true });
        }
      } catch (error) {
        console.error('Erro ao tentar resumir sessão:', error);
      }
    };

    tryResume();
  }, [isConnected, resume, navigate]);

  return null; // Este componente não renderiza nada
};
