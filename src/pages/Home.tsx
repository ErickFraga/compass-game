import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/useGameStore';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { playerName, setPlayerName, createRoom, joinRoom } = useGameStore();
  const [roomCode, setRoomCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCreateRoom = async () => {
    if (!playerName.trim()) {
      alert('Por favor, insira seu nome');
      return;
    }

    setIsLoading(true);
    try {
      await createRoom();
      // Navegar para a URL com o código da sala
      const { roomCode: newRoomCode } = useGameStore.getState();
      if (newRoomCode) {
        navigate(`/lobby/${newRoomCode}`);
      } else {
        navigate('/lobby');
      }
    } catch (error) {
      console.error('Erro ao criar sala:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleJoinRoom = async () => {
    if (!playerName.trim()) {
      alert('Por favor, insira seu nome');
      return;
    }

    if (!roomCode.trim()) {
      alert('Por favor, insira o código da sala');
      return;
    }

    setIsLoading(true);
    try {
      await joinRoom(roomCode.trim());
      // Navegar para a URL com o código da sala
      navigate(`/lobby/${roomCode.trim()}`);
    } catch (error) {
      console.error('Erro ao entrar na sala:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Compass Game</h1>
          <p className="text-gray-600">Crie ou entre em uma sala para jogar</p>
        </div>

        <div className="space-y-6">
          <div>
            <label htmlFor="playerName" className="block text-sm font-medium text-gray-700 mb-2">
              Seu Nome
            </label>
            <input
              id="playerName"
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="Digite seu nome"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            />
          </div>

          <div>
            <label htmlFor="roomCode" className="block text-sm font-medium text-gray-700 mb-2">
              Código da Sala
            </label>
            <input
              id="roomCode"
              type="text"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
              placeholder="Digite o código da sala"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            />
          </div>

          <div className="space-y-3">
            <button
              onClick={handleCreateRoom}
              disabled={isLoading || !playerName.trim()}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Criando...' : 'Criar Sala'}
            </button>

            <button
              onClick={handleJoinRoom}
              disabled={isLoading || !playerName.trim() || !roomCode.trim()}
              className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Entrando...' : 'Entrar na Sala'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
