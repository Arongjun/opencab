/** 简化热电偶/热电阻速查（常用点，非完整 ITS-90） */

export type TCType = "K" | "J" | "T" | "E" | "N" | "S";

/** mV 近似 → ℃（分段线性粗表，现场估算用） */
const K_TABLE: [number, number][] = [
  [-6.458, -200],
  [0, 0],
  [4.096, 100],
  [8.138, 200],
  [12.209, 300],
  [16.397, 400],
  [20.644, 500],
  [24.905, 600],
  [29.129, 700],
  [33.275, 800],
  [37.326, 900],
  [41.276, 1000],
];

const J_TABLE: [number, number][] = [
  [-7.89, -200],
  [0, 0],
  [5.269, 100],
  [10.779, 200],
  [16.327, 300],
  [21.848, 400],
  [27.393, 500],
  [33.102, 600],
  [39.132, 700],
  [45.494, 800],
];

function interpolate(table: [number, number][], x: number): number {
  if (x <= table[0][0]) return table[0][1];
  if (x >= table[table.length - 1][0]) return table[table.length - 1][1];
  for (let i = 0; i < table.length - 1; i++) {
    const [x0, y0] = table[i];
    const [x1, y1] = table[i + 1];
    if (x >= x0 && x <= x1) {
      const t = (x - x0) / (x1 - x0);
      return y0 + t * (y1 - y0);
    }
  }
  return NaN;
}

export function tcMvToTemp(type: TCType, mV: number): number {
  const table = type === "J" ? J_TABLE : K_TABLE;
  return interpolate(table, mV);
}

export function tcTempToMv(type: TCType, tempC: number): number {
  const table = type === "J" ? J_TABLE : K_TABLE;
  const inv = table.map(([mv, t]) => [t, mv] as [number, number]);
  return interpolate(inv, tempC);
}

/** Pt100：R = R0 (1 + A t + B t²) IEC 60751 近似 */
export function pt100Resistance(tempC: number): number {
  const R0 = 100;
  const A = 3.9083e-3;
  const B = -5.775e-7;
  if (tempC >= 0) return R0 * (1 + A * tempC + B * tempC * tempC);
  const C = -4.183e-12;
  return (
    R0 *
    (1 +
      A * tempC +
      B * tempC * tempC +
      C * (tempC - 100) * tempC * tempC * tempC)
  );
}

export function pt100TempFromR(r: number): number {
  // 牛顿迭代粗解
  let t = (r / 100 - 1) / 0.00385;
  for (let i = 0; i < 8; i++) {
    const ri = pt100Resistance(t);
    const dr = (pt100Resistance(t + 0.1) - ri) / 0.1;
    if (Math.abs(dr) < 1e-9) break;
    t -= (ri - r) / dr;
  }
  return t;
}
