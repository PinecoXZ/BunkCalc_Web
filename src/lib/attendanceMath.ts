export interface AttendanceEvaluation {
  pct: string;
  pctValue: number;
  isSafe: boolean;
  bunks: number;
  needed: number;
}

/**
 * Evaluates current attendance status and safe bunks / recovery classes
 * for the open-ended interactive landing-page calculators.
 */
export function evaluateAttendance(
  attendedInput: number,
  totalInput: number,
  targetPct: number = 75
): AttendanceEvaluation {
  const total = Math.max(1, totalInput);
  const attended = Math.min(total, Math.max(0, attendedInput));
  const pctValue = (attended / total) * 100;
  const targetRatio = Math.min(0.99, Math.max(0.01, targetPct / 100));

  if (pctValue >= targetPct) {
    const safeBunks = Math.max(
      0,
      Math.floor(Number(((attended - targetRatio * total) / targetRatio).toFixed(6)))
    );
    return {
      pct: pctValue.toFixed(1),
      pctValue,
      isSafe: true,
      bunks: safeBunks,
      needed: 0,
    };
  }

  const needed = Math.max(
    1,
    Math.ceil(Number(((targetRatio * total - attended) / (1 - targetRatio)).toFixed(6)))
  );
  return {
    pct: pctValue.toFixed(1),
    pctValue,
    isSafe: false,
    bunks: 0,
    needed,
  };
}
