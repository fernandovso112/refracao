
import React from 'react';
import { SimulationState, BeamType } from '../types';
import { MATERIALS } from '../constants';

interface Props {
  state: SimulationState;
  setState: React.Dispatch<React.SetStateAction<SimulationState>>;
  onReset: () => void;
}

const ControlSidebar: React.FC<Props> = ({ state, setState, onReset }) => {
  const updateParam = (key: keyof SimulationState, value: any) => {
    setState(prev => ({ ...prev, [key]: value }));
  };

  const handleMaterialChange = (side: 1 | 2, matName: string) => {
    const mat = MATERIALS[matName];
    if (side === 1) {
      setState(prev => ({
        ...prev,
        material1: matName,
        n1: mat.n || prev.n1,
        isCustomN1: matName === 'Personalizado'
      }));
    } else {
      setState(prev => ({
        ...prev,
        material2: matName,
        n2: mat.n || prev.n2,
        isCustomN2: matName === 'Personalizado'
      }));
    }
  };

  const handleScenario = (n1: number, n2: number, t1: number, m1: string, m2: string) => {
    setState(prev => ({
      ...prev,
      n1,
      n2,
      theta1: t1,
      material1: m1,
      material2: m2,
      isCustomN1: m1 === 'Personalizado',
      isCustomN2: m2 === 'Personalizado'
    }));
  };

  const inputNumberClass = "w-20 p-1 text-center border border-gray-300 rounded font-mono text-sm bg-white text-black focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all";
  const selectClass = "w-full p-2 border border-gray-300 rounded-lg bg-white text-black focus:ring-2 focus:ring-blue-400 outline-none transition-all appearance-none cursor-pointer";

  return (
    <aside className="w-[30%] bg-gray-50 border-r border-gray-200 p-6 overflow-y-auto h-full space-y-6">
      <div className="flex justify-between items-center mb-4">
         <h2 className="text-xl font-black text-gray-800 tracking-tight">CONTROLES</h2>
         <button 
           onClick={onReset}
           className="p-2 bg-gray-200 hover:bg-gray-300 rounded-full transition-colors text-gray-700"
           title="Resetar para o padrão"
         >
           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
           </svg>
         </button>
      </div>

      {/* Beam Selector Mode */}
      <div className="bg-white rounded-xl shadow-sm border-l-4 border-yellow-500 p-4 space-y-3">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Tipo de Visualização</h3>
        <div className="grid grid-cols-3 gap-2">
          {(['luz', 'canudo', 'ondas'] as BeamType[]).map((type) => (
            <button
              key={type}
              onClick={() => updateParam('beamType', type)}
              className={`py-2 px-1 rounded-lg text-xs font-bold border-2 transition-all ${
                state.beamType === type
                  ? 'bg-yellow-500 text-white border-yellow-600 shadow-md'
                  : 'bg-white text-gray-500 border-gray-100 hover:border-yellow-200'
              }`}
            >
              {type === 'luz' ? 'Raio Luz' : type === 'canudo' ? 'Canudo' : 'Ondas'}
            </button>
          ))}
        </div>
      </div>

      {/* Card 1: Meio 1 */}
      <div className="bg-white rounded-xl shadow-sm border-l-4 border-blue-400 p-4 space-y-4">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Meio 1 (Superior)</h3>
        <div className="relative">
          <select 
            className={selectClass}
            value={state.material1}
            onChange={(e) => handleMaterialChange(1, e.target.value)}
          >
            {Object.keys(MATERIALS).map(m => <option key={m} value={m}>{m}</option>)}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
        </div>
        
        <div className={`space-y-2 transition-opacity duration-300 ${state.isCustomN1 ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
          <div className="flex justify-between items-center">
            <label className="text-sm font-semibold text-gray-700">Índice n₁</label>
            <input 
              type="number" step="0.01" min="1.0" max="3.0"
              className={inputNumberClass}
              value={state.n1}
              onChange={(e) => updateParam('n1', parseFloat(e.target.value) || 1)}
            />
          </div>
          <input 
            type="range" min="1.0" max="3.0" step="0.01"
            className="w-full accent-blue-500 cursor-pointer"
            value={state.n1}
            onChange={(e) => updateParam('n1', parseFloat(e.target.value))}
          />
        </div>
      </div>

      {/* Card 2: Meio 2 */}
      <div className="bg-white rounded-xl shadow-sm border-l-4 border-red-400 p-4 space-y-4">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Meio 2 (Inferior)</h3>
        <div className="relative">
          <select 
            className={selectClass}
            value={state.material2}
            onChange={(e) => handleMaterialChange(2, e.target.value)}
          >
            {Object.keys(MATERIALS).map(m => <option key={m} value={m}>{m}</option>)}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
        </div>
        
        <div className={`space-y-2 transition-opacity duration-300 ${state.isCustomN2 ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
          <div className="flex justify-between items-center">
            <label className="text-sm font-semibold text-gray-700">Índice n₂</label>
            <input 
              type="number" step="0.01" min="1.0" max="3.0"
              className={inputNumberClass}
              value={state.n2}
              onChange={(e) => updateParam('n2', parseFloat(e.target.value) || 1)}
            />
          </div>
          <input 
            type="range" min="1.0" max="3.0" step="0.01"
            className="w-full accent-red-500 cursor-pointer"
            value={state.n2}
            onChange={(e) => updateParam('n2', parseFloat(e.target.value))}
          />
        </div>
      </div>

      {/* Card 3: Parâmetros do Feixe */}
      <div className="bg-white rounded-xl shadow-sm border-l-4 border-yellow-400 p-4 space-y-4">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Ângulo de Incidência</h3>
        
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-semibold text-gray-700">Ângulo θ₁ (°)</label>
            <input 
              type="number" min="0" max="90"
              className={inputNumberClass}
              value={state.theta1}
              onChange={(e) => updateParam('theta1', parseFloat(e.target.value) || 0)}
            />
          </div>
          <input 
            type="range" min="0" max="90" step="1"
            className="w-full accent-yellow-500 cursor-pointer"
            value={state.theta1}
            onChange={(e) => updateParam('theta1', parseFloat(e.target.value))}
          />
        </div>

        <div className="pt-2 space-y-2">
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className={`w-5 h-5 rounded border-2 transition-all ${state.showAngles ? 'bg-blue-500 border-blue-500' : 'bg-transparent border-gray-300'}`}>
              {state.showAngles && <svg className="text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
            </div>
            <input type="checkbox" className="hidden" checked={state.showAngles} onChange={(e) => updateParam('showAngles', e.target.checked)} />
            <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">Mostrar ângulos</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer group">
            <div className={`w-5 h-5 rounded border-2 transition-all ${state.showNormal ? 'bg-gray-700 border-gray-700' : 'bg-transparent border-gray-300'}`}>
              {state.showNormal && <svg className="text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
            </div>
            <input type="checkbox" className="hidden" checked={state.showNormal} onChange={(e) => updateParam('showNormal', e.target.checked)} />
            <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">Mostrar normal</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer group">
            <div className={`w-5 h-5 rounded border-2 transition-all ${state.showReflection ? 'bg-orange-500 border-orange-500' : 'bg-transparent border-gray-300'}`}>
              {state.showReflection && <svg className="text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
            </div>
            <input type="checkbox" className="hidden" checked={state.showReflection} onChange={(e) => updateParam('showReflection', e.target.checked)} />
            <span className="text-sm font-medium text-gray-700 group-hover:text-orange-600">Mostrar reflexão</span>
          </label>
        </div>
      </div>

      {/* Card 4: Cenários */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 space-y-3">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1 text-gray-400">Cenários de Aula</h3>
        <button 
          onClick={() => handleScenario(1.50, 1.33, 30, 'Vidro comum', 'Água')}
          className="w-full py-2 text-xs font-bold bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors border border-blue-200"
        >
          Vidro → Água (30°)
        </button>
        <button 
          onClick={() => handleScenario(1.00, 1.33, 45, 'Ar', 'Água')}
          className="w-full py-2 text-xs font-bold bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors border border-green-200"
        >
          Ar → Água (45°)
        </button>
        <button 
          onClick={() => handleScenario(1.33, 1.00, 49, 'Água', 'Ar')}
          className="w-full py-2 text-xs font-bold bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors border border-red-200"
        >
          Ângulo Crítico (Água)
        </button>
      </div>
    </aside>
  );
};

export default ControlSidebar;
