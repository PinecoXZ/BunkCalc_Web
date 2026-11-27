import { describe, it, expect } from 'vitest';
import { evaluateAttendance } from '../attendanceMath';

describe('evaluateAttendance', () => {
  it('computes safe bunks when at or above target', () => {
    // 21 / 26 = 80.8% -> 21 / 28 = 75.0% -> 2 safe bunks
    const res = evaluateAttendance(21, 26, 75);
    expect(res.isSafe).toBe(true);
    expect(res.bunks).toBe(2);
    expect(res.needed).toBe(0);
    expect(res.pct).toBe('80.8');
  });

  it('computes 0 safe bunks when exactly at threshold', () => {
    const res = evaluateAttendance(75, 100, 75);
    expect(res.isSafe).toBe(true);
    expect(res.bunks).toBe(0);
  });

  it('computes consecutive recovery classes needed without IEEE-754 drift', () => {
    // 3 / 4 = 75% at 80% target -> (3+1)/(4+1) = 80% -> 1 class needed
    const res = evaluateAttendance(3, 4, 80);
    expect(res.isSafe).toBe(false);
    expect(res.needed).toBe(1);
    expect(res.bunks).toBe(0);
  });

  it('clamps attended > total safely', () => {
    const res = evaluateAttendance(50, 20, 75);
    expect(res.pct).toBe('100.0');
    expect(res.isSafe).toBe(true);
  });
});
