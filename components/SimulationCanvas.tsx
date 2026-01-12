
import React, { useRef, useEffect } from 'react';
import { SimulationState, CalculationResult } from '../types';
import { CANVAS_WIDTH, CANVAS_HEIGHT, INTERFACE_Y, ORIGIN_X, MATERIALS } from '../constants';
import { degToRad } from '../services/physicsEngine';

interface Props {
  state: SimulationState;
  physics: CalculationResult;
}

const SimulationCanvas: React.FC<Props> = ({ state, physics }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;

    const draw = () => {
      time += 0.05;
      
      // 1. Backgrounds
      const color1 = state.material1 === 'Personalizado' ? 'rgba(200, 200, 255, 0.4)' : MATERIALS[state.material1].color;
      const color2 = state.material2 === 'Personalizado' ? 'rgba(255, 200, 200, 0.4)' : MATERIALS[state.material2].color;

      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      
      // Meio 1
      ctx.fillStyle = color1;
      ctx.fillRect(0, 0, CANVAS_WIDTH, INTERFACE_Y);
      
      // Meio 2
      ctx.fillStyle = color2;
      ctx.fillRect(0, INTERFACE_Y, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Interface Line
      ctx.beginPath();
      ctx.moveTo(0, INTERFACE_Y);
      ctx.lineTo(CANVAS_WIDTH, INTERFACE_Y);
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 1;
      ctx.stroke();

      // 2. Normal Line
      if (state.showNormal) {
        ctx.beginPath();
        ctx.setLineDash([8, 8]);
        ctx.moveTo(ORIGIN_X, 0);
        ctx.lineTo(ORIGIN_X, CANVAS_HEIGHT);
        ctx.strokeStyle = '#666';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.setLineDash([]); // Reset
      }

      const theta1Rad = degToRad(state.theta1);
      const incidentLen = 250;
      const startX = ORIGIN_X - Math.sin(theta1Rad) * incidentLen;
      const startY = INTERFACE_Y - Math.cos(theta1Rad) * incidentLen;

      // 3. Rendering based on Mode
      if (state.beamType === 'luz') {
        // Incident Ray
        const incidentGradient = ctx.createLinearGradient(startX, startY, ORIGIN_X, INTERFACE_Y);
        incidentGradient.addColorStop(0, 'rgba(255, 255, 0, 0.2)');
        incidentGradient.addColorStop(1, 'rgba(255, 255, 0, 1)');

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(ORIGIN_X, INTERFACE_Y);
        ctx.strokeStyle = incidentGradient;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Refracted Ray
        if (!physics.isTotalInternalReflection && physics.theta2 !== null) {
          const theta2Rad = degToRad(physics.theta2);
          const refractLen = 350;
          const refractEndX = ORIGIN_X + Math.sin(theta2Rad) * refractLen;
          const refractEndY = INTERFACE_Y + Math.cos(theta2Rad) * refractLen;

          const refractGradient = ctx.createLinearGradient(ORIGIN_X, INTERFACE_Y, refractEndX, refractEndY);
          refractGradient.addColorStop(0, 'rgba(255, 100, 0, 1)');
          refractGradient.addColorStop(1, 'rgba(255, 100, 0, 0.2)');

          ctx.beginPath();
          ctx.moveTo(ORIGIN_X, INTERFACE_Y);
          ctx.lineTo(refractEndX, refractEndY);
          ctx.strokeStyle = refractGradient;
          ctx.lineWidth = 4;
          ctx.stroke();
        }
      } else if (state.beamType === 'canudo') {
        // Incident "Straw" (Above water)
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(ORIGIN_X, INTERFACE_Y);
        ctx.strokeStyle = '#D2691E'; // Wood color
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Refracted "Straw" (Inside water)
        if (!physics.isTotalInternalReflection && physics.theta2 !== null) {
          const theta2Rad = degToRad(physics.theta2);
          const refractLen = 300;
          const refractEndX = ORIGIN_X + Math.sin(theta2Rad) * refractLen;
          const refractEndY = INTERFACE_Y + Math.cos(theta2Rad) * refractLen;

          ctx.beginPath();
          ctx.moveTo(ORIGIN_X, INTERFACE_Y);
          ctx.lineTo(refractEndX, refractEndY);
          ctx.strokeStyle = 'rgba(210, 105, 30, 0.6)'; // Refracted part slightly faded
          ctx.lineWidth = 14;
          ctx.stroke();
        }
      } else if (state.beamType === 'ondas') {
        const wavelengthBase = 30;
        const wavelength1 = wavelengthBase / state.n1;
        const wavelength2 = wavelengthBase / state.n2;
        
        // Draw Wavefronts Meio 1
        ctx.strokeStyle = 'rgba(255, 255, 0, 0.8)';
        ctx.lineWidth = 2;
        for (let i = -10; i < 15; i++) {
          const d = i * wavelength1 + (time * 5 % wavelength1);
          if (d < 0) continue;
          
          // Each wavefront line is perpendicular to ray
          const pX = ORIGIN_X - Math.sin(theta1Rad) * d;
          const pY = INTERFACE_Y - Math.cos(theta1Rad) * d;
          
          if (pY < INTERFACE_Y) {
            ctx.beginPath();
            const dx = Math.cos(theta1Rad) * 60;
            const dy = -Math.sin(theta1Rad) * 60;
            ctx.moveTo(pX - dx, pY - dy);
            ctx.lineTo(pX + dx, pY + dy);
            ctx.stroke();
          }
        }

        // Draw Wavefronts Meio 2
        if (!physics.isTotalInternalReflection && physics.theta2 !== null) {
          const theta2Rad = degToRad(physics.theta2);
          ctx.strokeStyle = 'rgba(255, 150, 0, 0.8)';
          for (let i = -15; i < 15; i++) {
            // Frequency match: wavelength2 must be such that wavefronts meet at boundary
            const d = i * wavelength2 + (time * (5 * (wavelength2/wavelength1)) % wavelength2);
            if (d < 0) continue;

            const pX = ORIGIN_X + Math.sin(theta2Rad) * d;
            const pY = INTERFACE_Y + Math.cos(theta2Rad) * d;

            if (pY > INTERFACE_Y) {
               ctx.beginPath();
               const dx = Math.cos(theta2Rad) * 60;
               const dy = -Math.sin(theta2Rad) * 60;
               ctx.moveTo(pX - dx, pY - dy);
               ctx.lineTo(pX + dx, pY + dy);
               ctx.stroke();
            }
          }
        }
      }

      // 4. Reflected Ray (Universal unless waves?)
      if (state.showReflection && state.beamType !== 'ondas') {
        const reflectEndX = ORIGIN_X + Math.sin(theta1Rad) * incidentLen;
        const reflectEndY = INTERFACE_Y - Math.cos(theta1Rad) * incidentLen;
        ctx.beginPath();
        ctx.moveTo(ORIGIN_X, INTERFACE_Y);
        ctx.lineTo(reflectEndX, reflectEndY);
        ctx.strokeStyle = physics.isTotalInternalReflection ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = physics.isTotalInternalReflection ? 4 : 2;
        ctx.stroke();
      }

      // 5. Angles Overlay
      if (state.showAngles) {
        ctx.beginPath();
        ctx.arc(ORIGIN_X, INTERFACE_Y, 80, -Math.PI / 2, -Math.PI / 2 - theta1Rad, true);
        ctx.fillStyle = 'rgba(0, 200, 0, 0.15)';
        ctx.lineTo(ORIGIN_X, INTERFACE_Y);
        ctx.fill();
        ctx.strokeStyle = '#00AA00';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (!physics.isTotalInternalReflection && physics.theta2 !== null) {
          const theta2Rad = degToRad(physics.theta2);
          ctx.beginPath();
          ctx.arc(ORIGIN_X, INTERFACE_Y, 100, Math.PI / 2, Math.PI / 2 - theta2Rad, true);
          ctx.fillStyle = 'rgba(0, 100, 255, 0.15)';
          ctx.lineTo(ORIGIN_X, INTERFACE_Y);
          ctx.fill();
          ctx.strokeStyle = '#0066FF';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationRef.current);
  }, [state, physics]);

  return (
    <div className="relative border-4 border-gray-200 rounded-xl overflow-hidden shadow-inner bg-white" style={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT }}>
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        className="block"
      />
      
      {/* HUD overlays */}
      <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
         <div className="bg-white/90 px-3 py-1 rounded-lg border-2 border-green-500 shadow-sm">
            <span className="text-green-600 font-bold text-lg">θ₁ = {state.theta1.toFixed(1)}°</span>
         </div>
         <div className="bg-white/80 px-2 py-0.5 rounded text-xs text-gray-600 font-bold shadow-sm">
            v₁ = {(physics.v1 / 1e8).toFixed(2)} × 10⁸ m/s
         </div>
      </div>

      <div className="absolute bottom-4 left-4 flex flex-col gap-2 pointer-events-none">
         <div className={`bg-white/90 px-3 py-1 rounded-lg border-2 shadow-sm ${physics.isTotalInternalReflection ? 'border-red-500 animate-pulse' : 'border-blue-500'}`}>
            <span className={`${physics.isTotalInternalReflection ? 'text-red-600' : 'text-blue-600'} font-bold text-lg`}>
              θ₂ = {physics.isTotalInternalReflection ? '--' : `${physics.theta2?.toFixed(1)}°`}
            </span>
         </div>
         <div className="bg-white/80 px-2 py-0.5 rounded text-xs text-gray-600 font-bold shadow-sm">
            v₂ = {(physics.v2 / 1e8).toFixed(2)} × 10⁸ m/s
         </div>
      </div>

      {physics.isTotalInternalReflection && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[-100px] pointer-events-none">
          <div className="bg-red-600 text-white px-6 py-3 rounded-full shadow-2xl animate-bounce font-black text-xl border-4 border-white uppercase">
            Reflexão Interna Total
          </div>
        </div>
      )}

      {/* Mode Indicator Overlay */}
      <div className="absolute bottom-4 right-4 bg-gray-900/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
        <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
          Modo: {state.beamType === 'luz' ? 'Raio Laser' : state.beamType === 'canudo' ? 'Objeto Físico' : 'Frentes de Onda'}
        </span>
      </div>

      {/* Angle labels positioned on canvas */}
      {state.showAngles && (
        <>
          <div className="absolute top-[230px] left-[320px] font-bold text-green-700 text-sm pointer-events-none">θ₁</div>
          {!physics.isTotalInternalReflection && (
            <div className="absolute top-[350px] left-[430px] font-bold text-blue-700 text-sm pointer-events-none">θ₂</div>
          )}
        </>
      )}
    </div>
  );
};

export default SimulationCanvas;
