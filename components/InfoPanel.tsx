
import React from 'react';
import { SimulationState, CalculationResult } from '../types';

interface Props {
  state: SimulationState;
  physics: CalculationResult;
}

const InfoPanel: React.FC<Props> = ({ state, physics }) => {
  const diff = Math.abs(
    state.n1 * Math.sin((state.theta1 * Math.PI) / 180) -
    (physics.theta2 !== null ? state.n2 * Math.sin((physics.theta2 * Math.PI) / 180) : 0)
  );
  
  const isBalanced = !physics.isTotalInternalReflection && diff < 0.001;

  let interpretationText = "";
  let interpretationColor = "text-gray-500";

  if (physics.isTotalInternalReflection) {
    interpretationText = "REFLEXÃO INTERNA TOTAL - Sem refração para o meio 2";
    interpretationColor = "text-red-600";
  } else if (state.n2 > state.n1) {
    interpretationText = "O raio APROXIMA-SE da normal (meio 2 é mais refringente)";
    interpretationColor = "text-blue-600";
  } else if (state.n2 < state.n1) {
    interpretationText = "O raio AFASTA-SE da normal (meio 2 é menos refringente)";
    interpretationColor = "text-orange-600";
  } else {
    interpretationText = "Sem refração significativa (meios idênticos)";
    interpretationColor = "text-gray-400";
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-6 flex flex-col items-center justify-center space-y-4">
      <div className="formula text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2">
        n₁ · sen θ₁ = n₂ · sen θ₂
      </div>
      
      <div className="formula text-lg space-x-2 text-blue-800">
        <span className="font-bold">{state.n1.toFixed(2)}</span>
        <span>×</span>
        <span>sen({state.theta1.toFixed(1)}°)</span>
        <span>=</span>
        <span className="font-bold">{state.n2.toFixed(2)}</span>
        <span>×</span>
        <span>sen({physics.isTotalInternalReflection ? "--" : physics.theta2?.toFixed(1) + "°"})</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="formula bg-gray-50 px-4 py-1 rounded-full border border-gray-200 text-sm font-semibold">
          {(state.n1 * Math.sin((state.theta1 * Math.PI) / 180)).toFixed(3)}
          {" ≈ "}
          {physics.isTotalInternalReflection ? "---" : (state.n2 * Math.sin((physics.theta2! * Math.PI) / 180)).toFixed(3)}
        </div>
        {isBalanced && <span className="text-emerald-500 font-bold text-xl">✓</span>}
      </div>

      <div className={`text-sm font-black uppercase tracking-wide ${interpretationColor}`}>
        {interpretationText}
      </div>

      {physics.criticalAngle && (
        <div className="text-xs text-gray-400 font-medium">
          Ângulo Crítico (n₁ → n₂): <span className="text-red-500 font-bold">{physics.criticalAngle.toFixed(2)}°</span>
        </div>
      )}
    </div>
  );
};

export default InfoPanel;
