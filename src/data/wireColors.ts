export type WireColorItem = {
  name: string;
  color: string;
  usage: string;
};

export const POWER_COLORS: WireColorItem[] = [
  { name: "黄", color: "#EAB308", usage: "L1 / A 相" },
  { name: "绿", color: "#22C55E", usage: "L2 / B 相" },
  { name: "红", color: "#EF4444", usage: "L3 / C 相" },
  { name: "淡蓝", color: "#38BDF8", usage: "N 中性线" },
  { name: "黄绿双色", color: "linear-gradient(90deg,#EAB308 50%,#22C55E 50%)", usage: "PE 保护地" },
  { name: "黑", color: "#1E293B", usage: "直流负极 / 控制常用" },
  { name: "棕", color: "#92400E", usage: "直流正极 / 单相相线常见" },
];

export const SIGNAL_NOTES = [
  "模拟量 4–20 mA 常用屏蔽双绞线，屏蔽单端接地（柜侧）。",
  "热电偶补偿导线必须与分度号匹配，极性不可反。",
  "RS-485 推荐 A/B 双绞 + 屏蔽，末端 120Ω 终端电阻。",
  "开关量 24V 与模拟量尽量分槽、分屏蔽敷设。",
];

export const SECTIONS = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240];
