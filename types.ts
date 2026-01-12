
export interface Material {
  name: string;
  n: number;
  color: string;
}

export type BeamType = 'luz' | 'canudo' | 'ondas';

export interface SimulationState {
  n1: number;
  n2: number;
  theta1: number;
  material1: string;
  material2: string;
  beamType: BeamType;
  showAngles: boolean;
  showNormal: boolean;
  showReflection: boolean;
  isCustomN1: boolean;
  isCustomN2: boolean;
}

export interface CalculationResult {
  theta2: number | null; // null represents Total Internal Reflection
  isTotalInternalReflection: boolean;
  v1: number;
  v2: number;
  criticalAngle: number | null;
}
