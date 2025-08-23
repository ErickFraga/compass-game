import React, { useState } from 'react';
import { useGameStore } from '../store/useGameStore';

export const HintPanel: React.FC = () => {
  const { submitHint, phase } = useGameStore();
  const [hintText, setHintText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!hintText.trim()) return;

    setIsSubmitting(true);
    try {
      submitHint(hintText.trim());
      setHintText('');
    } catch (error) {
      console.error('Erro ao enviar dica:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isDisabled = phase !== "WAITING_HINT" || isSubmitting;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Enviar Dica</h3>
      <div className="space-y-3">
        <textarea
          value={hintText}
          onChange={(e) => setHintText(e.target.value)}
          placeholder="Digite uma dica para ajudar os outros jogadores..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          rows={3}
          disabled={isDisabled}
          maxLength={200}
        />
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">
            {hintText.length}/200 caracteres
          </span>
          <button
            onClick={handleSubmit}
            disabled={isDisabled || !hintText.trim()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? 'Enviando...' : 'Enviar Dica'}
          </button>
        </div>
      </div>
    </div>
  );
};
