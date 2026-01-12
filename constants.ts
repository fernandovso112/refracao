
import { Material, SimulationState } from './types';

export const C_LIGHT = 299792458; // m/s

export const MATERIALS: Record<string, Material> = {
  'Ar': { name: 'Ar', n: 1.00, color: 'rgba(135, 206, 250, 0.3)' },
  'Água': { name: 'Água', n: 1.33, color: 'rgba(30, 144, 255, 0.4)' },
  'Vidro comum': { name: 'Vidro comum', n: 1.50, color: 'rgba(173, 216, 230, 0.5)' },
  'Vidro crown': { name: 'Vidro crown', n: 1.52, color: 'rgba(176, 224, 230, 0.5)' },
  'Diamante': { name: 'Diamante', n: 2.42, color: 'rgba(230, 230, 250, 0.6)' },
  'Personalizado': { name: 'Personalizado', n: 1.50, color: 'rgba(200, 200, 255, 0.4)' }
};

export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 600;
export const INTERFACE_Y = 300;
export const ORIGIN_X = 400;

export const INITIAL_STATE: SimulationState = {
  n1: 1.00,
  n2: 1.33,
  theta1: 45,
  material1: 'Ar',
  material2: 'Água',
  beamType: 'luz',
  showAngles: true,
  showNormal: true,
  showReflection: true,
  isCustomN1: false,
  isCustomN2: false
};
