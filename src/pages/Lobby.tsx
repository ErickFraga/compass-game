import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useGameStore } from '../store/useGameStore';
import { RoomHeader } from '../components/RoomHeader';
import { PlayersList } from '../components/PlayersList';

export const Lobby: React.FC = () => {
  const navigate = useNavigate();
  const { roomCode: urlRoomCode } = useParams<{ roomCode: string }>();
  const { snapshot, playerId, playerName, rename, leave, resume } = useGameStore();
  const [newName, setNewName] = useState(playerName);
  const [isRenaming, setIsRenaming] = useState(false);

  const isHost = snapshot?.hostId === playerId;

  // Verificar se o usuário está na sala correta
  if (urlRoomCode && snapshot && snapshot.code !== urlRoomCode) {
    // Se o código da URL não corresponde ao da sala atual, redirecionar
    navigate(`/join/${urlRoomCode}`);
    return null;
  }

  const handleRename = () => {
    if (!newName.trim() || newName === playerName) return;

    setIsRenaming(true);
    try {
      rename(newName.trim());
    } catch (error) {
      console.error('Erro ao renomear:', error);
    } finally {
      setIsRenaming(false);
    }
  };

  const handleLeave = () => {
    leave();
    navigate('/');
  };

  const handleStartGame = () => {
    // Placeholder para a fase 3
    alert('Funcionalidade será implementada na próxima fase!');
  };

  const handleShareRoom = () => {
    const roomUrl = `${window.location.origin}/join/${snapshot?.code}`;
    // if (navigator.share) {
    //   navigator.share({
    //     title: 'Compass Game - Sala',
    //     text: `Entre na minha sala do Compass Game! Código: ${snapshot?.code}`,
    //     url: roomUrl,
    //   });
    // } else {
    navigator.clipboard.writeText(roomUrl).then(() => {
      // alert('Link da sala copiado para a área de transferência!');
    }).catch(() => {
      // alert(`Link da sala: ${roomUrl}`);
    });
    // }
  };

  if (!snapshot) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando sala...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        <RoomHeader />

        <div className="grid gap-6">
          <PlayersList />

          {/* Seção para compartilhar a sala
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Compartilhar Sala</h3>
            <div className="flex space-x-2">
              <input
                type="text"
                value={`${window.location.origin}/join/${snapshot.code}`}
                readOnly
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
              />
              <button
                onClick={handleShareRoom}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              >
                Compartilhar
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Compartilhe este link para que outros jogadores entrem na sala
            </p>
          </div> */}

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Seu Nome</h3>
            <div className="flex space-x-2">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleRename()}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Digite seu novo nome"
                disabled={isRenaming}
              />
              <button
                onClick={handleRename}
                disabled={isRenaming || !newName.trim() || newName === playerName}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isRenaming ? 'Salvando...' : 'Renomear'}
              </button>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={handleLeave}
              className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
            >
              Sair da Sala
            </button>

            {isHost && (
              <button
                onClick={handleStartGame}
                disabled={snapshot.players.length < 2}
                className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Começar Jogo
              </button>
            )}
          </div>

          {isHost && snapshot.players.length < 2 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-yellow-800 text-sm">
                Aguarde pelo menos 2 jogadores para começar o jogo.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
