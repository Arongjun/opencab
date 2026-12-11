/** Modbus RTU / TCP 主站报文与寄存器解码 */

export type Fc = 1 | 2 | 3 | 4 | 5 | 6 | 15 | 16;
export type WordOrder = "ABCD" | "CDAB" | "BADC" | "DCBA";

export function crc16Modbus(data: number[]): number {
  let crc = 0xffff;
  for (const b of data) {
    crc ^= b & 0xff;
    for (let i = 0; i < 8; i++) {
      if (crc & 1) crc = (crc >>> 1) ^ 0xa001;
      else crc >>>= 1;
    }
  }
  return crc & 0xffff;
}

export function toHex(bytes: number[]): string {
  return bytes.map((b) => (b & 0xff).toString(16).padStart(2, "0").toUpperCase()).join(" ");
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

function u16(n: number) {
  const v = n & 0xffff;
  return [(v >> 8) & 0xff, v & 0xff];
}

export function appendCrc(pduWithSlave: number[]): number[] {
  const crc = crc16Modbus(pduWithSlave);
  return [...pduWithSlave, crc & 0xff, (crc >> 8) & 0xff];
}

export function buildRead(
  slave: number,
  fc: 1 | 2 | 3 | 4,
  start: number,
  quantity: number,
): number[] {
  return appendCrc([slave & 0xff, fc, ...u16(start), ...u16(quantity)]);
}

export function buildWriteSingleRegister(slave: number, addr: number, value: number): number[] {
  return appendCrc([slave & 0xff, 0x06, ...u16(addr), ...u16(value)]);
}

export function buildWriteSingleCoil(slave: number, addr: number, on: boolean): number[] {
  return appendCrc([slave & 0xff, 0x05, ...u16(addr), ...(on ? [0xff, 0x00] : [0x00, 0x00])]);
}

export function buildWriteMultipleRegisters(
  slave: number,
  start: number,
  values: number[],
): number[] {
  const body = values.flatMap((v) => u16(v));
  return appendCrc([
    slave & 0xff,
    0x10,
    ...u16(start),
    ...u16(values.length),
    body.length & 0xff,
    ...body,
  ]);
}

export function buildReadHolding(slave: number, startAddr: number, quantity: number): number[] {
  return buildRead(slave, 3, startAddr, quantity);
}

export function buildWriteSingle(slave: number, addr: number, value: number): number[] {
  return buildWriteSingleRegister(slave, addr, value);
}

export function verifyCrc(frame: number[]): boolean {
  if (frame.length < 4) return false;
  const body = frame.slice(0, -2);
  const lo = frame[frame.length - 2];
  const hi = frame[frame.length - 1];
  const crc = crc16Modbus(body);
  return (crc & 0xff) === lo && ((crc >> 8) & 0xff) === hi;
}

let txId = 1;

/** TCP：MBAP + PDU（不含 CRC） */
export function rtuToTcp(rtu: number[]): { adu: number[]; id: number } {
  if (rtu.length < 4) throw new Error("RTU 帧过短");
  const pdu = rtu.slice(0, -2);
  const unit = pdu[0];
  const rest = pdu.slice(1);
  const id = txId++ & 0xffff;
  const len = rest.length + 1;
  const adu = [
    (id >> 8) & 0xff,
    id & 0xff,
    0x00,
    0x00,
    (len >> 8) & 0xff,
    len & 0xff,
    unit,
    ...rest,
  ];
  return { adu, id };
}

export function tcpToRtu(tcp: number[]): number[] {
  if (tcp.length < 8) throw new Error("TCP 响应过短");
  const unit = tcp[6];
  const pdu = tcp.slice(7);
  return appendCrc([unit, ...pdu]);
}

export type ParsedRead = {
  fc: number;
  exception?: number;
  bits?: boolean[];
  registers?: number[];
  summary: string;
};

const EX: Record<number, string> = {
  1: "非法功能",
  2: "非法地址",
  3: "非法数据",
  4: "从站故障",
  5: "确认",
  6: "从站忙",
  10: "网关路径不可用",
  11: "网关无响应",
};

export function parseRtuResponse(frame: number[]): ParsedRead {
  if (!verifyCrc(frame)) throw new Error("CRC 校验失败");
  const fc = frame[1];
  if (fc & 0x80) {
    const code = frame[2];
    return {
      fc: fc & 0x7f,
      exception: code,
      summary: `异常 ${code} ${EX[code] ?? ""}`.trim(),
    };
  }
  if (fc === 1 || fc === 2) {
    const count = frame[2];
    const bits: boolean[] = [];
    for (let i = 0; i < count; i++) {
      const b = frame[3 + i];
      for (let bit = 0; bit < 8; bit++) bits.push(((b >> bit) & 1) === 1);
    }
    return { fc, bits, summary: `读位 ${bits.length} 点` };
  }
  if (fc === 3 || fc === 4) {
    const count = frame[2];
    const registers: number[] = [];
    for (let i = 0; i < count; i += 2) {
      registers.push(((frame[3 + i] << 8) | frame[4 + i]) & 0xffff);
    }
    return { fc, registers, summary: `读寄存器 ${registers.length} 个` };
  }
  if (fc === 5 || fc === 6 || fc === 15 || fc === 16) {
    const addr = (frame[2] << 8) | frame[3];
    const val = (frame[4] << 8) | frame[5];
    return { fc, summary: `写确认 地址 ${addr} 值 ${val}` };
  }
  return { fc, summary: `FC${fc.toString().padStart(2, "0")} 响应 ${frame.length} 字节` };
}

export function expectedRtuLength(buf: number[]): number | null {
  if (buf.length < 3) return null;
  const fc = buf[1];
  if (fc & 0x80) return 5;
  if (fc === 1 || fc === 2 || fc === 3 || fc === 4) return 5 + buf[2];
  if (fc === 5 || fc === 6 || fc === 15 || fc === 16) return 8;
  return null;
}

export function toSigned16(v: number): number {
  const n = v & 0xffff;
  return n > 32767 ? n - 65536 : n;
}

export function orderBytes(r0: number, r1: number, order: WordOrder): Uint8Array {
  const a = (r0 >> 8) & 0xff;
  const b = r0 & 0xff;
  const c = (r1 >> 8) & 0xff;
  const d = r1 & 0xff;
  const map: Record<WordOrder, number[]> = {
    ABCD: [a, b, c, d],
    CDAB: [c, d, a, b],
    BADC: [b, a, d, c],
    DCBA: [d, c, b, a],
  };
  return new Uint8Array(map[order]);
}

export function regsToFloat(r0: number, r1: number, order: WordOrder): number {
  const bytes = orderBytes(r0, r1, order);
  const view = new DataView(bytes.buffer);
  return view.getFloat32(0, false);
}

export function regsToInt32(r0: number, r1: number, order: WordOrder): number {
  const bytes = orderBytes(r0, r1, order);
  const view = new DataView(bytes.buffer);
  return view.getInt32(0, false);
}

export function regsToUint32(r0: number, r1: number, order: WordOrder): number {
  return regsToInt32(r0, r1, order) >>> 0;
}
