import { useMemo, useState } from "react";
import {
  currentFromPower,
  powerFromCurrent,
  type Phase,
} from "../core/electrical";
import { round } from "../core/signal";
import { Field, ResultCard, ToolShell } from "../components/ToolShell";

export function ElectricalPower() {
  const [mode, setMode] = useState<"I" | "P">("I");
  const [phase, setPhase] = useState<Phase>("3");
  const [p, setP] = useState(15);
  const [i, setI] = useState(30);
  const [u, setU] = useState(380);
  const [cos, setCos] = useState(0.85);
  const [eta, setEta] = useState(0.92);

  const out = useMemo(() => {
    if (mode === "I") {
      return round(currentFromPower(p, u, cos, phase, eta), 3);
    }
    return round(powerFromCurrent(i, u, cos, phase, eta), 3);
  }, [mode, phase, p, i, u, cos, eta]);

  return (
    <ToolShell
      id="elec-power"
      title="功率 / 电流"
      subtitle="单相 / 三相电机与负荷估算"
    >
      <div className="grid-2">
        <div className="panel">
          <div className="seg">
            <button
              type="button"
              className={mode === "I" ? "active" : ""}
              onClick={() => setMode("I")}
            >
              功率 → 电流
            </button>
            <button
              type="button"
              className={mode === "P" ? "active" : ""}
              onClick={() => setMode("P")}
            >
              电流 → 功率
            </button>
          </div>
          <div className="seg">
            <button
              type="button"
              className={phase === "1" ? "active" : ""}
              onClick={() => setPhase("1")}
            >
              单相
            </button>
            <button
              type="button"
              className={phase === "3" ? "active" : ""}
              onClick={() => setPhase("3")}
            >
              三相
            </button>
          </div>
          {mode === "I" ? (
            <Field label="功率 kW">
              <input
                type="number"
                value={p}
                onChange={(e) => setP(Number(e.target.value))}
              />
            </Field>
          ) : (
            <Field label="电流 A">
              <input
                type="number"
                value={i}
                onChange={(e) => setI(Number(e.target.value))}
              />
            </Field>
          )}
          <Field label="线电压 V">
            <input
              type="number"
              value={u}
              onChange={(e) => setU(Number(e.target.value))}
            />
          </Field>
          <Field label="功率因数 cosφ">
            <input
              type="number"
              value={cos}
              step={0.01}
              onChange={(e) => setCos(Number(e.target.value))}
            />
          </Field>
          <Field label="效率 η">
            <input
              type="number"
              value={eta}
              step={0.01}
              onChange={(e) => setEta(Number(e.target.value))}
            />
          </Field>
        </div>
        <div className="panel results">
          <ResultCard
            title={mode === "I" ? "电流 A" : "功率 kW"}
            value={String(out)}
            hint={phase === "3" ? "三相公式" : "单相公式"}
          />
        </div>
      </div>
    </ToolShell>
  );
}
