import React from 'react';
import { useGameStore } from '../store/useGameStore';

export const ProgressBar: React.FC = () => {
  const { progress, phase, snapshot } = useGameStore();

  if (phase !== "COLLECTING_GUESSES" || !snapshot) {
    return null;
  }

  const percentage = progress.total > 0 ? (progress.count / progress.total) * 100 : 0;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-gray-800">Progresso dos Palpites</h3>
        <span className="text-sm font-medium text-gray-600">
          {progress.count}/{progress.total}
        </span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3">
        <div
          className="bg-blue-600 h-3 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="text-sm text-gray-500 mt-2">
        Aguardando todos os jogadores confirmarem seus palpites...
      </p>
    </div>
  );
};
