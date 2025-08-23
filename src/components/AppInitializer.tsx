import { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { createSocket } from '../sockets/socket';
import { useGameStore } from '../store/useGameStore';

export const AppInitializer: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { connect, resume, clearSession, isConnected } = useGameStore();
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

        // Verificar se o usuário está tentando entrar em um lobby específico
        const joinMatch = location.pathname.match(/\/join\/([A-Z0-9]+)/);
        const lobbyMatch = location.pathname.match(/\/lobby\/([A-Z0-9]+)/);
        const targetRoomCode = joinMatch?.[1] || lobbyMatch?.[1];

        // Verificar se há uma sessão anterior salva
        const savedRoomCode = localStorage.getItem("roomCode");

        // Se estamos na página inicial, não tentar resumir automaticamente
        if (location.pathname === '/') {
          console.log('Na página inicial, não tentando resumir sessão');
          return;
        }

        if (targetRoomCode && savedRoomCode) {
          // Se o usuário está tentando entrar em um lobby diferente
          if (targetRoomCode !== savedRoomCode) {
            console.log(`Usuário tentando entrar em lobby diferente: ${targetRoomCode} vs ${savedRoomCode}`);
            // Limpar sessão anterior
            clearSession();
            return;
          } else {
            // Mesmo lobby, pode tentar resumir
            console.log(`Mesmo lobby detectado: ${targetRoomCode}`);
          }
        }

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
