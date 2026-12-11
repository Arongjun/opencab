import { useMemo, useState } from "react";
import {
  acVoltageDropApprox,
  dcVoltageDrop,
  dropPercent,
  roughCopperAmpacity,
} from "../core/electrical";
import { round } from "../core/signal";
import { SECTIONS } from "../data/wireColors";
import { Field, ResultCard, ToolShell } from "../components/ToolShell";

export function CableDrop() {
  const [kind, setKind] = useState<"ac" | "dc">("ac");
  const [i, setI] = useState(20);
  const [l, setL] = useState(50);
  const [s, setS] = useState(4);
  const [u, setU] = useState(380);
  const [cos, setCos] = useState(0.85);

  const drop = useMemo(() => {
    return kind === "dc"
      ? round(dcVoltageDrop(i, l, s), 3)
      : round(acVoltageDropApprox(i, l, s, cos), 3);
  }, [kind, i, l, s, cos]);

  const pct = round(dropPercent(drop, u), 2);
  const amp = round(roughCopperAmpacity(s), 1);

  return (
    <ToolShell
      id="cable-drop"
      title="电缆压降 / 载流"
      subtitle="铜芯近似计算，选型请再核对规范与敷设条件"
    >
      <div className="grid-2">
        <div className="panel">
          <div className="seg">
            <button
              type="button"
              className={kind === "ac" ? "active" : ""}
              onClick={() => setKind("ac")}
            >
              三相交流近似
            </button>
            <button
              type="button"
              className={kind === "dc" ? "active" : ""}
              onClick={() => setKind("dc")}
            >
              直流往返
            </button>
          </div>
          <Field label="电流 A">
            <input
              type="number"
              value={i}
              onChange={(e) => setI(Number(e.target.value))}
            />
          </Field>
          <Field label="单程长度 m">
            <input
              type="number"
              value={l}
              onChange={(e) => setL(Number(e.target.value))}
            />
          </Field>
          <Field label="截面积 mm²">
            <select value={s} onChange={(e) => setS(Number(e.target.value))}>
              {SECTIONS.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </Field>
          <Field label="系统电压 V">
            <input
              type="number"
              value={u}
              onChange={(e) => setU(Number(e.target.value))}
            />
          </Field>
          {kind === "ac" ? (
            <Field label="cosφ">
              <input
                type="number"
                value={cos}
                step={0.01}
                onChange={(e) => setCos(Number(e.target.value))}
              />
            </Field>
          ) : null}
        </div>
        <div className="panel results">
          <ResultCard title="压降 V" value={String(drop)} />
          <ResultCard
            title="压降占比 %"
            value={String(pct)}
            hint={pct > 5 ? "偏大，建议加大截面或缩短路径" : "一般控制在 3%~5% 内"}
          />
          <ResultCard
            title="经验载流 A（铜）"
            value={`≈ ${amp}`}
            hint="空气敷设粗值，仅供参考"
          />
        </div>
      </div>
    </ToolShell>
  );
}
