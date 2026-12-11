import type { ComponentType, ReactNode } from "react";
import { SignalConvert } from "./SignalConvert";
import { TempSensor } from "./TempSensor";
import { ElectricalPower } from "./ElectricalPower";
import { CableDrop } from "./CableDrop";
import { WireColors } from "./WireColors";
import { IoCheckout } from "./IoCheckout";
import { LoopCheck } from "./LoopCheck";
import { ModbusFrame } from "./ModbusFrame";
import { ServoPulse } from "./ServoPulse";
import { SerialPortTool } from "./SerialPort";
import { NetworkPing } from "./NetworkPing";
import { PlcInstructions } from "./PlcInstructions";
import { Translation } from "./Translation";
import { Resources } from "./Resources";
import { About } from "./About";
import { Placeholder } from "./Placeholder";

export type ToolCategory =
  | "通讯调试"
  | "运动控制"
  | "电气计算"
  | "电工百宝箱"
  | "仪表仪控"
  | "PLC·HMI"
  | "现场调试"
  | "资源中心";

export type ToolDef = {
  id: string;
  name: string;
  category: ToolCategory;
  keywords: string[];
  blurb: string;
  component: ComponentType;
};

function ph(
  id: string,
  name: string,
  category: ToolCategory,
  keywords: string[],
  blurb: string,
  points: string[],
): ToolDef {
  return {
    id,
    name,
    category,
    keywords,
    blurb,
    component: () => (
      <Placeholder id={id} title={name} subtitle={blurb} points={points} />
    ),
  };
}

export const CATEGORIES: ToolCategory[] = [
  "通讯调试",
  "运动控制",
  "电气计算",
  "电工百宝箱",
  "仪表仪控",
  "PLC·HMI",
  "现场调试",
  "资源中心",
];

export const TOOLS: ToolDef[] = [
  {
    id: "serial-port",
    name: "串口助手",
    category: "通讯调试",
    keywords: ["串口", "com", "rs232", "rs485", "uart"],
    blurb: "Web Serial 收发十六进制",
    component: SerialPortTool,
  },
  {
    id: "network-ping",
    name: "网口连通",
    category: "通讯调试",
    keywords: ["网口", "ping", "ip", "端口", "tcp"],
    blurb: "IP/端口连通参考",
    component: NetworkPing,
  },
  {
    id: "modbus-frame",
    name: "Modbus 主站",
    category: "通讯调试",
    keywords: ["modbus", "rtu", "tcp", "crc", "寄存器", "轮询"],
    blurb: "RTU/TCP 轮询、读写寄存器",
    component: ModbusFrame,
  },
  ph(
    "brand-test",
    "品牌连通模板",
    "通讯调试",
    ["西门子", "三菱", "汇川", "品牌"],
    "各品牌常见端口与参数备忘",
    [
      "西门子 S7：端口 102，机架/槽位",
      "三菱 MC：端口与软元件地址",
      "汇川 / 汇川 EtherCAT 参数备忘",
      "欢迎 PR 补充真实联调经验",
    ],
  ),
  {
    id: "servo-pulse",
    name: "伺服步进当量",
    category: "运动控制",
    keywords: ["伺服", "步进", "脉冲", "电子齿轮", "导程"],
    blurb: "脉冲当量与电子齿轮",
    component: ServoPulse,
  },
  {
    id: "elec-power",
    name: "功率电流",
    category: "电气计算",
    keywords: ["功率", "电流", "三相", "电机", "kW"],
    blurb: "单相/三相功率电流互换",
    component: ElectricalPower,
  },
  {
    id: "cable-drop",
    name: "电缆压降",
    category: "电气计算",
    keywords: ["电缆", "压降", "载流", "线径", "截面"],
    blurb: "压降与经验载流",
    component: CableDrop,
  },
  {
    id: "wire-colors",
    name: "线色速查",
    category: "电工百宝箱",
    keywords: ["线色", "相序", "接地", "屏蔽", "接线"],
    blurb: "动力色标与信号备忘",
    component: WireColors,
  },
  ph(
    "elec-symbols",
    "电气符号",
    "电工百宝箱",
    ["符号", "图纸", "图例"],
    "常用电气图例速查（骨架）",
    ["接触器、继电器、电机、仪表符号", "后续补充 SVG 图例库"],
  ),
  {
    id: "signal-4-20",
    name: "4–20 mA 换算",
    category: "仪表仪控",
    keywords: ["4-20", "毫安", "变送器", "量程", "信号"],
    blurb: "电流 ↔ 工程量",
    component: SignalConvert,
  },
  {
    id: "temp-sensor",
    name: "热电阻热电偶",
    category: "仪表仪控",
    keywords: ["pt100", "热电偶", "K型", "温度", "电阻"],
    blurb: "Pt100 / K·J 粗算",
    component: TempSensor,
  },
  {
    id: "plc-instructions",
    name: "指令速查",
    category: "PLC·HMI",
    keywords: ["指令", "梯形图", "ton", "mov", "西门子", "三菱"],
    blurb: "常用指令与通讯模板",
    component: PlcInstructions,
  },
  ph(
    "hmi-checklist",
    "HMI 画面检查",
    "PLC·HMI",
    ["hmi", "画面", "组态", "mcgs", "wincc"],
    "画面发布前检查清单（骨架）",
    ["点位绑定核对", "权限与操作确认", "报警页与消音", "欢迎按项目模板 PR"],
  ),
  {
    id: "io-checkout",
    name: "I/O 对点",
    category: "现场调试",
    keywords: ["对点", "io", "点位", "调试", "记录"],
    blurb: "对点表与 CSV 导出",
    component: IoCheckout,
  },
  {
    id: "loop-check",
    name: "仪表回路检查",
    category: "现场调试",
    keywords: ["回路", "仪表", "接地", "校验", "联锁"],
    blurb: "上电前回路走查清单",
    component: LoopCheck,
  },
  {
    id: "translation",
    name: "工控翻译",
    category: "资源中心",
    keywords: ["翻译", "英文", "术语"],
    blurb: "中英术语对照",
    component: Translation,
  },
  {
    id: "resources",
    name: "资源导航",
    category: "资源中心",
    keywords: ["资源", "学习", "链接", "规范"],
    blurb: "外链与社区入口",
    component: Resources,
  },
  {
    id: "about",
    name: "关于与赞赏",
    category: "资源中心",
    keywords: ["关于", "赞赏", "支持", "协议", "license"],
    blurb: "协议说明与微信赞赏码",
    component: About,
  },
  ph(
    "remote-placeholder",
    "远程相关",
    "资源中心",
    ["远程", "向日葵", "下载"],
    "开源主仓不内置远程控制商业导流",
    ["可用系统自带远程或自建方案", "社区插件可自行扩展"],
  ),
];

export function findTool(id: string) {
  return TOOLS.find((t) => t.id === id);
}

export function searchTools(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return TOOLS;
  return TOOLS.filter((t) => {
    const hay = `${t.name} ${t.blurb} ${t.category} ${t.keywords.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });
}

export function toolsByCategory(cat: ToolCategory) {
  return TOOLS.filter((t) => t.category === cat);
}

export function renderTool(id: string): ReactNode {
  const t = findTool(id);
  if (!t) return <div className="panel">未找到工具</div>;
  const C = t.component;
  return <C />;
}
