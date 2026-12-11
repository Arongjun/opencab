export type ResourceLink = {
  title: string;
  desc: string;
  url?: string;
  tag: string;
};

export const RESOURCES: ResourceLink[] = [
  {
    title: "工控翻译备忘",
    desc: "PLC / HMI / 仪表常见中英对照（应用内工具）",
    tag: "翻译",
  },
  {
    title: "Modbus 组织",
    desc: "协议规范与资源",
    url: "https://modbus.org/",
    tag: "协议",
  },
  {
    title: "IEC 61131-3",
    desc: "PLC 编程语言国际标准概念速查",
    tag: "标准",
  },
  {
    title: "开柜贡献指南",
    desc: "欢迎提交计算工具、速查表与 bug 修复",
    tag: "社区",
  },
];

export const TRANSLATIONS: { zh: string; en: string }[] = [
  { zh: "可编程逻辑控制器", en: "PLC (Programmable Logic Controller)" },
  { zh: "人机界面", en: "HMI (Human Machine Interface)" },
  { zh: "变送器", en: "Transmitter" },
  { zh: "传感器", en: "Sensor" },
  { zh: "执行器", en: "Actuator" },
  { zh: "量程", en: "Range / Span" },
  { zh: "精度", en: "Accuracy" },
  { zh: "联锁", en: "Interlock" },
  { zh: "急停", en: "Emergency Stop (E-Stop)" },
  { zh: "变频器", en: "VFD / Inverter" },
  { zh: "伺服驱动器", en: "Servo Drive" },
  { zh: "脉冲当量", en: "Pulse Equivalent" },
  { zh: "电子齿轮", en: "Electronic Gear Ratio" },
  { zh: "对点", en: "I/O Checkout / Point-to-Point Test" },
  { zh: "屏蔽层", en: "Cable Shield" },
  { zh: "补偿导线", en: "Thermocouple Compensating Cable" },
  { zh: "保持寄存器", en: "Holding Register" },
  { zh: "线圈", en: "Coil" },
  { zh: "离散输入", en: "Discrete Input" },
  { zh: "模拟量输入", en: "Analog Input (AI)" },
];
