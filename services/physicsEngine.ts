
import { CalculationResult } from '../types';
import { C_LIGHT } from '../constants';

export const degToRad = (deg: number) => (deg * Math.PI) / 180;
export const radToDeg = (rad: number) => (rad * 180) / Math.PI;

export function calculatePhysics(n1: number, n2: number, theta1Deg: number): CalculationResult {
  const theta1Rad = degToRad(theta1Deg);
  const sinTheta1 = Math.sin(theta1Rad);
  
  // Snell's Law: n1 * sin(theta1) = n2 * sin(theta2)
  // sin(theta2) = (n1 / n2) * sin(theta1)
  const ratio = (n1 / n2) * sinTheta1;
  
  let theta2: number | null = null;
  let isTotalInternalReflection = false;
  
  if (ratio > 1) {
    isTotalInternalReflection = true;
  } else {
    theta2 = radToDeg(Math.asin(ratio));
  }
  
  const v1 = C_LIGHT / n1;
  const v2 = C_LIGHT / n2;
  
  let criticalAngle: number | null = null;
  if (n1 > n2) {
    criticalAngle = radToDeg(Math.asin(n2 / n1));
  }
  
  return {
    theta2,
    isTotalInternalReflection,
    v1,
    v2,
    criticalAngle
  };
}
