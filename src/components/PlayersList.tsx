import React from 'react';
import { useGameStore } from '../store/useGameStore';

export const PlayersList: React.FC = () => {
  const { snapshot, playerId } = useGameStore();

  if (!snapshot) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Jogadores ({snapshot.players.length})</h3>

      <div className="space-y-2">
        {snapshot.players.map((player) => {
          const isHost = player.id === snapshot.hostId;
          const isCurrentPlayer = player.id === playerId;

          return (
            <div
              key={player.id}
              className={`flex items-center justify-between p-3 rounded-lg border ${isCurrentPlayer
                  ? 'bg-blue-50 border-blue-200'
                  : 'bg-gray-50 border-gray-200'
                }`}
            >
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-800">
                    {player.name}
                  </span>
                  {isHost && (
                    <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full font-medium">
                      Host
                    </span>
                  )}
                  {isCurrentPlayer && (
                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full font-medium">
                      Você
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${player.connected ? 'bg-green-500' : 'bg-gray-400'}`} />
                <span className="text-xs text-gray-500">
                  {player.connected ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
