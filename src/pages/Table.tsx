import React, { useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/useGameStore';
import { TurnHeader } from '../components/TurnHeader';
import { HintPanel } from '../components/HintPanel';
import { ProgressBar } from '../components/ProgressBar';
import { Dial } from '../components/Dial';
import { PlayersList } from '../components/PlayersList';

export const Table: React.FC = () => {
  const navigate = useNavigate();
  const {
    snapshot,
    playerId,
    phase,
    theme,
    giverId,
    secret,
    hint,
    myGuess,
    mySubmitted,
    requestSecret,
    setMyGuess,
    submitGuess,
    forceReveal,
    nextTurn,
    leave
  } = useGameStore();

  const isHost = snapshot?.hostId === playerId;
  const isGiver = playerId === giverId;

  const myScore = snapshot?.players.find(p => p.id === playerId)?.score;
  // Redirecionar se não estiver em uma sala
  useEffect(() => {
    if (!snapshot) {
      navigate('/');
    }
  }, [snapshot, navigate]);

  // Redirecionar se o jogo não começou
  useEffect(() => {
    if (snapshot && snapshot.status === 'lobby') {
      navigate(`/lobby/${snapshot.code}`);
    }
  }, [snapshot, navigate]);

  const handleLeave = () => {
    leave();
    navigate('/');
  };

  const handleRequestSecret = () => {
    requestSecret();
  };

  const handleSubmitGuess = () => {
    submitGuess();
  };

  const handleForceReveal = () => {
    forceReveal();
  };

  const handleNextTurn = () => {
    nextTurn();
  };

  console.log('phase', phase)
  console.log('theme', theme)
  console.log('giverId', giverId)
  const renderHint = useCallback(() => {
    if (phase === "COLLECTING_GUESSES" && hint) {

      return (
        <div className="mb-6 text-center">
          <div className="text-sm text-gray-600 mb-2">Dica do doador:</div>
          <div className="text-lg font-medium text-blue-700 italic bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
            "{hint}"
          </div>
        </div>
      )
    } else return null
  }, [hint])

  // Mostrar loading se não temos snapshot ou se o jogo ainda não começou
  if (!snapshot || snapshot.status === 'lobby') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando jogo...</p>
        </div>
      </div>
    );
  }

  // Se o jogo começou mas ainda não temos tema/giverId, mostrar tela de aguardo
  if (!theme || !giverId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Aguardando início do turno...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <TurnHeader />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Coluna principal - Dial e controles */}
          <div className="lg:col-span-2 space-y-6">
            {/* Área do Dial */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex flex-col items-center">
                {/* Mostrar dica durante a coleta de palpites */}
                {
                  hint ? (
                    <div className="mb-6 text-center">
                      <div className="text-sm text-gray-600 mb-2">A dica é:</div>
                      <div className="text-lg font-bold text-blue-700 italic bg-blue-50 px-4 py-2 rounded-lg border border-blue-200 uppercase">
                        {hint}
                      </div>
                    </div>) : null
                }
                {
                  phase === "SCORING" && myScore ? (
                    <div className="mb-6 text-center">
                      <div className="text-sm text-gray-600 mb-2">Você marcou:</div>
                      <div className="text-lg font-bold text-blue-700 italic bg-blue-50 px-4 py-2 rounded-lg border border-blue-200 uppercase">
                        {myScore} pontos
                      </div>
                    </div>) : null
                }

                <Dial
                  value={myGuess}
                  onChange={isGiver ? undefined : setMyGuess}
                  showMarkerAt={secret}
                  labelLeft={theme.left}
                  labelRight={theme.right}
                  showScoreBands={phase === "REVEALING" || phase === "SCORING" || (isGiver && secret !== undefined)}
                  readOnly={isGiver || phase === "REVEALING" || phase === "SCORING"}
                  showMarker={!isGiver}
                />

                {/* Controles específicos por fase */}
                {phase === "WAITING_HINT" && isGiver && (
                  <div className="mt-6 text-center">
                    {secret === undefined ? (
                      <button
                        onClick={handleRequestSecret}
                        className="px-6 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors"
                      >
                        Ver Segredo
                      </button>
                    ) : (
                      <div className="text-center">
                        <HintPanel />
                      </div>
                    )}
                  </div>
                )}

                {phase === "COLLECTING_GUESSES" && !isGiver && (
                  <div className="mt-6 text-center">
                    <button
                      onClick={handleSubmitGuess}
                      disabled={mySubmitted}
                      className="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {mySubmitted ? 'Palpite Enviado ✓' : 'Confirmar Palpite'}
                    </button>
                  </div>
                )}

                {phase === "REVEALING" && (
                  <div className="mt-6 text-center">
                    <div className="text-lg font-semibold text-gray-800 mb-2">
                      Dica enviada:
                    </div>
                    <div className="text-gray-600 mb-4 italic">
                      "{hint}"
                    </div>
                    <div className="text-sm text-gray-500">
                      O alvo está marcado em verde no dial
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Barra de progresso */}
            <ProgressBar />

            {/* Ações do host */}
            {isHost && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Ações do Host</h3>
                <div className="flex gap-3">
                  {phase === "COLLECTING_GUESSES" && (
                    <button
                      onClick={handleForceReveal}
                      className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-colors"
                    >
                      Forçar Revelação
                    </button>
                  )}

                  {phase === "REVEALING" && (
                    <button
                      onClick={handleNextTurn}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
                    >
                      Próximo Turno
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Coluna lateral - Lista de jogadores */}
          <div className="space-y-6">
            <PlayersList />

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Ações</h3>
              <button
                onClick={handleLeave}
                className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
              >
                Sair da Mesa
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
