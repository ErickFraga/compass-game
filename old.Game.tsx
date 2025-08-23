import { useState } from 'react';
import { Dial } from './src/components/Dial';
import { Panel } from './src/components/Panel';
import { circDist, pointsForDistance } from './src/lib/scoring';

type Phase = "idle" | "guessing" | "revealed";

export const Game: React.FC = () => {
  const [phase, setPhase] = useState<Phase>("idle");
  const [secret, setSecret] = useState<number | null>(null);
  const [guess, setGuess] = useState(25);
  const [hint, setHint] = useState("");
  const [lastScore, setLastScore] = useState<{ dist: number; points: number } | null>(null);

  const handleNewSecret = () => {
    setSecret(Math.random() * 100);
    setPhase("guessing");
    setLastScore(null);
    setHint("");
  };

  const handleReveal = () => {
    if (secret === null) return;

    const dist = circDist(guess / 100, secret / 100);
    const points = pointsForDistance(dist);

    setPhase("revealed");
    setLastScore({ dist, points });
  };

  const handleReset = () => {
    setPhase("idle");
    setSecret(null);
    setGuess(25);
    setHint("");
    setLastScore(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Compass</h1>
          <div className="text-xl text-gray-600 font-medium">
            Doce ↔ Salgado
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Coluna Esquerda - Controles */}
          <div className="space-y-6 lg:max-w-">
            {/* Input da Dica */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <label htmlFor="hint" className="block text-sm font-medium text-gray-700 mb-2">
                Dica (opcional)
              </label>
              <input
                id="hint"
                type="text"
                value={hint}
                onChange={(e) => setHint(e.target.value)}
                placeholder="Digite uma dica para você mesmo..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={phase === "revealed"}
              />
            </div>

            {/* Dial */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
                Seu Palpite
              </h3>
              <Dial
                value={guess}
                onChange={phase === "guessing" ? setGuess : undefined}
                showMarkerAt={phase === "revealed" ? secret! : undefined}
                showScoreBands={phase === "revealed"}
                labelLeft="Doce"
                labelRight="Salgado"
              />
            </div>

            {/* Botões */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleNewSecret}
                disabled={phase === "guessing"}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-lg transition-colors"
              >
                Novo Segredo
              </button>

              <button
                onClick={handleReveal}
                disabled={phase !== "guessing"}
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-lg transition-colors"
              >
                Revelar
              </button>

              <button
                onClick={handleReset}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Coluna Direita - Resultado */}
          <div className="space-y-6">
            {phase === "idle" && (
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                <div className="text-center text-gray-600">
                  <p className="text-lg mb-2">Bem-vindo ao Compass!</p>
                  <p className="text-sm">
                    Clique em "Novo Segredo" para começar uma nova rodada.
                  </p>
                </div>
              </div>
            )}

            {phase === "guessing" && (
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                <div className="text-center text-gray-600">
                  <p className="text-lg mb-2">Ajuste seu palpite!</p>
                  <p className="text-sm">
                    Use o mouse/touch no dial ou as setas do teclado para ajustar.
                  </p>
                </div>
              </div>
            )}

            {phase === "revealed" && lastScore && (
              <Panel distance={lastScore.dist} points={lastScore.points} />
            )}
          </div>
        </div>

        {/* Instruções */}
        <div className="mt-8 bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Como Jogar</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <p className="mb-2"><strong>1.</strong> Clique em "Novo Segredo" para gerar um valor aleatório.</p>
              <p className="mb-2"><strong>2.</strong> Ajuste o dial para fazer seu palpite entre Doce e Salgado.</p>
            </div>
            <div>
              <p className="mb-2"><strong>3.</strong> Clique em "Revelar" para ver o resultado e sua pontuação.</p>
              <p className="mb-2"><strong>4.</strong> Quanto mais próximo do segredo, mais pontos você ganha!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
