import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useGameStore } from '../store/useGameStore';

export const Join: React.FC = () => {
  const navigate = useNavigate();
  const { roomCode } = useParams<{ roomCode: string }>();
  const { playerName, setPlayerName, joinRoom } = useGameStore();
  const [name, setName] = useState(playerName);
  const [isLoading, setIsLoading] = useState(false);

  const handleJoinRoom = async () => {
    if (!name.trim()) {
      alert('Por favor, insira seu nome');
      return;
    }

    if (!roomCode) {
      alert('Código da sala inválido');
      return;
    }

    setIsLoading(true);
    try {
      // Salvar o nome do jogador
      setPlayerName(name.trim());

      // Entrar na sala
      await joinRoom(roomCode);

      // Navegar para o lobby
      navigate(`/lobby/${roomCode}`);
    } catch (error) {
      console.error('Erro ao entrar na sala:', error);
      alert('Erro ao entrar na sala. Verifique se o código está correto.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Entrar na Sala</h1>
          <p className="text-gray-600">Você foi convidado para uma sala do Compass Game</p>

          {roomCode && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Código da Sala:</p>
              <p className="text-xl font-mono font-bold text-blue-600">{roomCode}</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <label htmlFor="playerName" className="block text-sm font-medium text-gray-700 mb-2">
              Seu Nome
            </label>
            <input
              id="playerName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleJoinRoom()}
              placeholder="Digite seu nome"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
              autoFocus
            />
          </div>

          <div className="space-y-3">
            <button
              onClick={handleJoinRoom}
              disabled={isLoading || !name.trim()}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Entrando...' : 'Entrar na Sala'}
            </button>

            <button
              onClick={handleBackToHome}
              disabled={isLoading}
              className="w-full bg-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-300 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Voltar ao Início
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
