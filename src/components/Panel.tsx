import React from 'react';
import { BANDS } from '../lib/scoring';

type PanelProps = {
  distance: number;
  points: number;
};

export const Panel: React.FC<PanelProps> = ({ distance, points }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Resultado</h3>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Distância:</span>
          <span className="font-mono font-medium text-gray-800">
            {(distance * 100).toFixed(1)}% do círculo
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-600">Pontos:</span>
          <span className={`font-bold text-lg ${points === 4 ? 'text-green-600' :
            points === 3 ? 'text-blue-600' :
              points === 2 ? 'text-yellow-600' :
                points === 1 ? 'text-orange-600' :
                  'text-red-600'
            }`}>
            {points}
          </span>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-3">Faixas de Pontuação</h4>
        <div className="space-y-2">
          {BANDS.map((band, index) => (
            <div key={index} className="flex justify-between items-center text-sm">
              <span className="text-gray-600">
                ≤ {(band.max * 100).toFixed(1)}%
              </span>
              <span className={`font-medium ${band.points === 4 ? 'text-green-600' :
                band.points === 3 ? 'text-blue-600' :
                  band.points === 2 ? 'text-yellow-600' :
                    'text-orange-600'
                }`}>
                {band.points} pontos
              </span>
            </div>
          ))}
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">&gt; {(BANDS[BANDS.length - 1].max * 100).toFixed(1)}%</span>
            <span className="font-medium text-red-600">0 pontos</span>
          </div>
        </div>
      </div>
    </div>
  );
};
