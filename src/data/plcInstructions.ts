export type Instruction = {
  code: string;
  name: string;
  brand: string;
  note: string;
};

export const INSTRUCTIONS: Instruction[] = [
  { brand: "西门子 S7", code: "NO / NC", name: "常开/常闭触点", note: "LAD 基本触点" },
  { brand: "西门子 S7", code: "Coil", name: "线圈输出", note: "Q / M / DB 位" },
  { brand: "西门子 S7", code: "P / N", name: "上升/下降沿", note: "S7-1200/1500 优先原生边沿触点" },
  { brand: "西门子 S7", code: "MOVE", name: "传送", note: "赋值，注意类型匹配" },
  { brand: "西门子 S7", code: "TON / TOF / TP", name: "定时器", note: "IEC 定时器，时间用 TIME" },
  { brand: "西门子 S7", code: "CTU / CTD", name: "计数器", note: "需复位条件" },
  { brand: "三菱", code: "LD / LDI", name: "取常开/常闭", note: "梯形图起始" },
  { brand: "三菱", code: "AND / ANI", name: "串联", note: "与逻辑" },
  { brand: "三菱", code: "OUT", name: "输出", note: "线圈" },
  { brand: "三菱", code: "SET / RST", name: "置位/复位", note: "保持型输出常用" },
  { brand: "三菱", code: "MOV", name: "传送", note: "D 寄存器常用" },
  { brand: "汇川", code: "与西门子类似", name: "LAD/FBD", note: "AutoShop 指令风格接近 IEC" },
  { brand: "通用", code: "PID", name: "PID 控制", note: "先手动再切自动，注意正反作用" },
  { brand: "通用", code: "Scale", name: "线性换算", note: "RAW ↔ 工程量，对应 4–20mA" },
];

export const COMM_TEMPLATES = [
  {
    name: "S7 TCP（常见）",
    items: ["协议: ISO-on-TCP / S7", "端口: 102", "机架/槽位按 CPU", "防火墙放行 102"],
  },
  {
    name: "Modbus TCP",
    items: ["端口: 502", "单元标识 Unit ID", "寄存器地址注意 0/1 基"],
  },
  {
    name: "Modbus RTU",
    items: ["9600/19200 8N1 常见", "从站地址 1–247", "终端电阻 120Ω", "A/B 勿接反"],
  },
  {
    name: "三菱 MC 协议",
    items: ["TCP 常见端口 5007/5001 视系列", "软元件地址格式注意", "二进制/ASCII 帧"],
  },
];
