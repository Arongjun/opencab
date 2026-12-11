import type { ReactNode } from "react";
import { useAppStore } from "./store";
import { ModbusFrame } from "../tools/ModbusFrame";
import { SerialPortTool } from "../tools/SerialPort";
import { SignalConvert } from "../tools/SignalConvert";
import { TempSensor } from "../tools/TempSensor";
import { ElectricalPower } from "../tools/ElectricalPower";
import { CableDrop } from "../tools/CableDrop";
import { IoCheckout } from "../tools/IoCheckout";
import { LoopCheck } from "../tools/LoopCheck";
import { WireColors } from "../tools/WireColors";
import { PlcInstructions } from "../tools/PlcInstructions";
import { Translation } from "../tools/Translation";
import { About } from "../tools/About";

const PANES: Record<string, { id: string; label: string; node: ReactNode }[]> = {
  comm: [
    { id: "modbus", label: "Modbus", node: <ModbusFrame /> },
    { id: "serial", label: "串口", node: <SerialPortTool /> },
  ],
  calc: [
    { id: "signal", label: "4–20 mA", node: <SignalConvert /> },
    { id: "temp", label: "温度", node: <TempSensor /> },
    { id: "power", label: "功率电流", node: <ElectricalPower /> },
    { id: "cable", label: "电缆压降", node: <CableDrop /> },
  ],
  field: [
    { id: "io", label: "对点", node: <IoCheckout /> },
    { id: "loop", label: "回路检查", node: <LoopCheck /> },
  ],
  ref: [
    { id: "wire", label: "线色", node: <WireColors /> },
    { id: "plc", label: "指令", node: <PlcInstructions /> },
    { id: "tr", label: "翻译", node: <Translation /> },
    { id: "about", label: "关于", node: <About /> },
  ],
};

export function DeskView() {
  const desk = useAppStore((s) => s.desk);
  const panes = useAppStore((s) => s.panes);
  const setPane = useAppStore((s) => s.setPane);
  const list = PANES[desk];
  const current = panes[desk];
  const active = list.find((p) => p.id === current) ?? list[0];

  return (
    <div className="desk">
      <div className="pane-tabs">
        {list.map((p) => (
          <button
            key={p.id}
            type="button"
            className={p.id === active.id ? "on" : ""}
            onClick={() => setPane(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="desk-fill">{active.node}</div>
    </div>
  );
}

export function statusText(desk: string, pane: string) {
  const item = PANES[desk]?.find((p) => p.id === pane);
  const deskName = { comm: "通讯", calc: "计算", field: "现场", ref: "速查" }[desk] ?? "";
  return `${deskName} · ${item?.label ?? ""}`;
}
