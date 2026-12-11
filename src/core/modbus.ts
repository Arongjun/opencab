/** Modbus RTU 帧构建与 CRC */

export function crc16Modbus(data: number[]): number {
  let crc = 0xffff;
  for (const b of data) {
    crc ^= b;
    for (let i = 0; i < 8; i++) {
      if (crc & 1) crc = (crc >>> 1) ^ 0xa001;
      else crc >>>= 1;
    }
  }
  return crc & 0xffff;
}

export function toHex(bytes: number[]): string {
  return bytes.map((b) => b.toString(16).padStart(2, "0").toUpperCase()).join(" ");
}

export function parseHex(input: string): number[] {
  const cleaned = input.replace(/0x/gi, " ").replace(/[,;\s]+/g, " ").trim();
  if (!cleaned) return [];
  return cleaned.split(" ").map((p) => {
    const n = parseInt(p, 16);
    if (Number.isNaN(n) || n < 0 || n > 255) throw new Error(`无效字节: ${p}`);
    return n;
  });
}

/** FC03 读保持寄存器 */
export function buildReadHolding(
  slave: number,
  startAddr: number,
  quantity: number,
): number[] {
  const frame = [
    slave & 0xff,
    0x03,
    (startAddr >> 8) & 0xff,
    startAddr & 0xff,
    (quantity >> 8) & 0xff,
    quantity & 0xff,
  ];
  const crc = crc16Modbus(frame);
  return [...frame, crc & 0xff, (crc >> 8) & 0xff];
}

/** FC06 写单寄存器 */
export function buildWriteSingle(
  slave: number,
  addr: number,
  value: number,
): number[] {
  const frame = [
    slave & 0xff,
    0x06,
    (addr >> 8) & 0xff,
    addr & 0xff,
    (value >> 8) & 0xff,
    value & 0xff,
  ];
  const crc = crc16Modbus(frame);
  return [...frame, crc & 0xff, (crc >> 8) & 0xff];
}

export function verifyCrc(frame: number[]): boolean {
  if (frame.length < 3) return false;
  const body = frame.slice(0, -2);
  const lo = frame[frame.length - 2];
  const hi = frame[frame.length - 1];
  const crc = crc16Modbus(body);
  return (crc & 0xff) === lo && ((crc >> 8) & 0xff) === hi;
}
