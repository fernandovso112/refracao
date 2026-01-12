
import React, { useState, useMemo } from 'react';
import ControlSidebar from './components/ControlSidebar';
import SimulationCanvas from './components/SimulationCanvas';
import InfoPanel from './components/InfoPanel';
import { SimulationState } from './types';
import { INITIAL_STATE } from './constants';
import { calculatePhysics } from './services/physicsEngine';

const App: React.FC = () => {
  const [state, setState] = useState<SimulationState>(INITIAL_STATE);

  const physics = useMemo(() => {
    return calculatePhysics(state.n1, state.n2, state.theta1);
  }, [state.n1, state.n2, state.theta1]);

  const resetAll = () => {
    setState(INITIAL_STATE);
  };

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden text-gray-900">
      {/* Sidebar - Fixed 30% */}
      <ControlSidebar state={state} setState={setState} onReset={resetAll} />

      {/* Main Content Area - 70% */}
      <main className="flex-1 flex flex-col p-8 items-center justify-start bg-white h-full overflow-y-auto">
        
        {/* Header (Integrated into Main Area for a cleaner look) */}
        <div className="w-full max-w-[800px] mb-8 flex justify-between items-end border-b-2 border-gray-100 pb-4">
           <div>
             <h1 className="text-3xl font-black text-blue-900">Refração da Luz</h1>
             <p className="text-gray-500 font-medium italic">Simulador Educacional da Lei de Snell-Descartes</p>
           </div>
           <div className="hidden md:block text-right">
              <span className="text-xs font-black text-gray-300 uppercase block">Versão 2.0</span>
              <span className="text-xs text-gray-400">© 2025 Prof. Fernando Victor</span>
           </div>
        </div>

        {/* Info Panel */}
        <div className="w-full max-w-[800px]">
          <InfoPanel state={state} physics={physics} />
        </div>

        {/* Simulation Canvas Area */}
        <div className="relative">
          <SimulationCanvas state={state} physics={physics} />
          
          {/* Visual Legend overlays (Optional for higher aesthetics) */}
          <div className="absolute -left-16 top-1/4 -rotate-90 text-[10px] font-bold text-gray-300 uppercase tracking-[0.3em] pointer-events-none">
            Meio Incidente
          </div>
          <div className="absolute -left-16 bottom-1/4 -rotate-90 text-[10px] font-bold text-gray-300 uppercase tracking-[0.3em] pointer-events-none">
            Meio Refratado
          </div>
        </div>

        {/* Footer info for Projection accessiblity */}
        <div className="mt-12 text-center max-w-2xl px-8 py-4 bg-gray-50 rounded-2xl border border-gray-100">
          <p className="text-xs text-gray-400 leading-relaxed font-medium">
            Instrução: Use os controles à esquerda para alterar os meios ou o ângulo de incidência. 
            Observe como o raio se comporta ao passar de um meio mais refringente para um menos refringente e vice-versa. 
            A reflexão interna total ocorre quando o raio tenta sair de um meio mais denso para um menos denso com um ângulo superior ao crítico.
          </p>
        </div>
      </main>
    </div>
  );
};

export default App;
