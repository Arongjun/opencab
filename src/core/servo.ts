/** 伺服 / 步进脉冲当量与电子齿轮 */

export function pulseEquivalent(
  leadMm: number,
  pulsesPerRev: number,
  gearNum = 1,
  gearDen = 1,
): number {
  if (pulsesPerRev <= 0 || gearDen <= 0) return NaN;
  return (leadMm * gearNum) / (pulsesPerRev * gearDen);
}

export function distanceToPulses(
  distanceMm: number,
  equivalentMmPerPulse: number,
): number {
  if (equivalentMmPerPulse === 0) return NaN;
  return distanceMm / equivalentMmPerPulse;
}

export function electronicGear(
  motorPulsesPerRev: number,
  encoderPulsesPerRev: number,
  reduction = 1,
): { numerator: number; denominator: number; ratio: number } {
  const numerator = motorPulsesPerRev;
  const denominator = encoderPulsesPerRev * reduction;
  return {
    numerator,
    denominator,
    ratio: denominator === 0 ? NaN : numerator / denominator,
  };
}
