import { useState } from "react";
import { ToolShell } from "../components/ToolShell";

const ITEMS = [
  "仪表供电电压正确（24V / 220V 等）",
  "信号线极性正确（+ / −，热电偶正负）",
  "屏蔽单端接地，未形成地环",
  "量程与 PLC/HMI 量程一致",
  "4 mA / 12 mA / 20 mA 三点校验通过",
  "现场显示与上位一致（允许误差内）",
  "报警上下限与联锁逻辑已确认",
  "阀门/执行器方向与开度反馈正确",
  "接线端子紧固，线号与图纸一致",
  "回路图 / 位号牌已更新",
];

export function LoopCheck() {
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const done = Object.values(checked).filter(Boolean).length;

  return (
    <ToolShell
      id="loop-check"
      title="仪表回路检查"
      subtitle="电源 · 信号 · 接地 · 量程 · 联锁 — 上电前走查"
    >
      <div className="toolbar-row">
        <span className="badge">
          {done}/{ITEMS.length} 已勾
        </span>
        <button type="button" onClick={() => setChecked({})}>
          清空
        </button>
      </div>
      <ul className="checklist">
        {ITEMS.map((text, i) => (
          <li key={text}>
            <label>
              <input
                type="checkbox"
                checked={!!checked[i]}
                onChange={(e) =>
                  setChecked((c) => ({ ...c, [i]: e.target.checked }))
                }
              />
              <span>{text}</span>
            </label>
          </li>
        ))}
      </ul>
    </ToolShell>
  );
}
