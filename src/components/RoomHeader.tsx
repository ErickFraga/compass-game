import React, { useState } from 'react';
import { useGameStore } from '../store/useGameStore';

export const RoomHeader: React.FC = () => {
  const { snapshot, isConnected } = useGameStore();
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    if (!snapshot?.code) return;
    const roomUrl = `${window.location.origin}/join/${snapshot.code}`;
    try {
      await navigator.clipboard.writeText(roomUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Erro ao copiar código:', error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">Sala</h2>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-mono font-bold text-blue-600">
                {snapshot?.code || '---'}
              </span>
              <button
                onClick={copyToClipboard}
                className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded transition-colors"
              >
                {copied ? 'Copiado!' : 'Copiar'}
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
          <span className="text-sm text-gray-600">
            {isConnected ? 'Conectado' : 'Desconectado'}
          </span>
        </div>
      </div>
    </div>
  );
};
