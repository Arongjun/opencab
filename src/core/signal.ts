/** 4–20 mA / 0–10 V ↔ 工程量 */

export function mAToEng(
  mA: number,
  engMin: number,
  engMax: number,
  signalMin = 4,
  signalMax = 20,
): number {
  if (signalMax === signalMin) return engMin;
  const ratio = (mA - signalMin) / (signalMax - signalMin);
  return engMin + ratio * (engMax - engMin);
}

export function engToMA(
  eng: number,
  engMin: number,
  engMax: number,
  signalMin = 4,
  signalMax = 20,
): number {
  if (engMax === engMin) return signalMin;
  const ratio = (eng - engMin) / (engMax - engMin);
  return signalMin + ratio * (signalMax - signalMin);
}

export function voltageToEng(
  v: number,
  engMin: number,
  engMax: number,
  vMin = 0,
  vMax = 10,
): number {
  return mAToEng(v, engMin, engMax, vMin, vMax);
}

export function engToVoltage(
  eng: number,
  engMin: number,
  engMax: number,
  vMin = 0,
  vMax = 10,
): number {
  return engToMA(eng, engMin, engMax, vMin, vMax);
}

/** 量程比与精度估算：精度%FS * 量程 → 绝对误差 */
export function absoluteError(span: number, accuracyPercentFS: number): number {
  return (Math.abs(span) * accuracyPercentFS) / 100;
}

export function round(n: number, digits = 4): number {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}
