import React from 'react';
import { useGameStore } from '../store/useGameStore';

export const TurnHeader: React.FC = () => {
  const { theme, giverId, snapshot, playerId } = useGameStore();

  if (!theme || !giverId || !snapshot) {
    return null;
  }

  const giver = snapshot.players.find(p => p.id === giverId);
  const isMe = playerId === giverId;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            {theme.left} ↔ {theme.right}
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Doador:</span>
            <span className={`text-sm font-medium px-2 py-1 rounded ${isMe
              ? 'bg-blue-100 text-blue-800'
              : 'bg-gray-100 text-gray-800'
              }`}>
              {giver?.name || 'Desconhecido'}
              {isMe && ' (Você)'}
            </span>
          </div>
        </div>

        <div className="text-right">
          <div className="text-sm text-gray-500">Código da sala</div>
          <div className="text-lg font-mono font-bold text-gray-800">{snapshot.code}</div>
        </div>
      </div>
    </div>
  );
};
