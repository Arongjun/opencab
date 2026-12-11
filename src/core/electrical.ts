/** 电气常用计算 */

export type Phase = "1" | "3";

export function currentFromPower(
  powerKW: number,
  voltageV: number,
  cosPhi: number,
  phase: Phase,
  efficiency = 1,
): number {
  if (voltageV <= 0 || cosPhi <= 0 || efficiency <= 0) return NaN;
  if (phase === "1") {
    return (powerKW * 1000) / (voltageV * cosPhi * efficiency);
  }
  return (powerKW * 1000) / (Math.sqrt(3) * voltageV * cosPhi * efficiency);
}

export function powerFromCurrent(
  currentA: number,
  voltageV: number,
  cosPhi: number,
  phase: Phase,
  efficiency = 1,
): number {
  if (phase === "1") {
    return (voltageV * currentA * cosPhi * efficiency) / 1000;
  }
  return (Math.sqrt(3) * voltageV * currentA * cosPhi * efficiency) / 1000;
}

/** 直流压降 ΔU = 2 * I * ρ * L / S （往返） */
export function dcVoltageDrop(
  currentA: number,
  lengthM: number,
  sectionMm2: number,
  resistivity = 0.0175,
): number {
  if (sectionMm2 <= 0) return NaN;
  return (2 * currentA * resistivity * lengthM) / sectionMm2;
}

/** 三相交流近似压降 ΔU = √3 * I * L * (R cosφ + X sinφ) — 简化用阻性 */
export function acVoltageDropApprox(
  currentA: number,
  lengthM: number,
  sectionMm2: number,
  cosPhi: number,
  resistivity = 0.0175,
): number {
  if (sectionMm2 <= 0) return NaN;
  const r = (resistivity * lengthM) / sectionMm2;
  return Math.sqrt(3) * currentA * r * cosPhi;
}

export function dropPercent(dropV: number, systemV: number): number {
  if (systemV <= 0) return NaN;
  return (dropV / systemV) * 100;
}

/** 经验载流量粗算（铜芯多芯，空气敷设近似，仅供参考） */
export function roughCopperAmpacity(sectionMm2: number): number {
  const table: Record<number, number> = {
    1.5: 18,
    2.5: 25,
    4: 32,
    6: 41,
    10: 57,
    16: 76,
    25: 101,
    35: 125,
    50: 151,
    70: 192,
    95: 232,
    120: 269,
    150: 309,
    185: 353,
    240: 415,
  };
  if (table[sectionMm2] != null) return table[sectionMm2];
  const keys = Object.keys(table)
    .map(Number)
    .sort((a, b) => a - b);
  for (let i = 0; i < keys.length - 1; i++) {
    if (sectionMm2 > keys[i] && sectionMm2 < keys[i + 1]) {
      const t =
        (sectionMm2 - keys[i]) / (keys[i + 1] - keys[i]);
      return table[keys[i]] + t * (table[keys[i + 1]] - table[keys[i]]);
    }
  }
  return sectionMm2 * 4;
}
