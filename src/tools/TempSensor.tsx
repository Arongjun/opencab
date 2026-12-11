import { useMemo, useState } from "react";
import {
  pt100Resistance,
  pt100TempFromR,
  tcMvToTemp,
  tcTempToMv,
  type TCType,
} from "../core/thermocouple";
import { round } from "../core/signal";
import { Field, ResultCard, ToolShell } from "../components/ToolShell";

export function TempSensor() {
  const [kind, setKind] = useState<"pt100" | "tc">("pt100");
  const [tc, setTc] = useState<TCType>("K");
  const [dir, setDir] = useState<"toEng" | "toRaw">("toEng");
  const [raw, setRaw] = useState(100);
  const [temp, setTemp] = useState(0);

  const out = useMemo(() => {
    if (kind === "pt100") {
      return dir === "toEng"
        ? round(pt100TempFromR(raw), 3)
        : round(pt100Resistance(temp), 3);
    }
    return dir === "toEng"
      ? round(tcMvToTemp(tc, raw), 2)
      : round(tcTempToMv(tc, temp), 3);
  }, [kind, tc, dir, raw, temp]);

  return (
    <ToolShell
      id="temp-sensor"
      title="热电阻 / 热电偶"
      subtitle="Pt100 与 K/J 型粗算，现场估算用（非计量检定）"
    >
      <div className="grid-2">
        <div className="panel">
          <div className="seg">
            <button
              type="button"
              className={kind === "pt100" ? "active" : ""}
              onClick={() => {
                setKind("pt100");
                setRaw(100);
              }}
            >
              Pt100
            </button>
            <button
              type="button"
              className={kind === "tc" ? "active" : ""}
              onClick={() => {
                setKind("tc");
                setRaw(0);
              }}
            >
              热电偶
            </button>
          </div>
          {kind === "tc" ? (
            <Field label="分度号">
              <select
                value={tc}
                onChange={(e) => setTc(e.target.value as TCType)}
              >
                <option value="K">K</option>
                <option value="J">J</option>
              </select>
            </Field>
          ) : null}
          <div className="seg">
            <button
              type="button"
              className={dir === "toEng" ? "active" : ""}
              onClick={() => setDir("toEng")}
            >
              {kind === "pt100" ? "Ω → ℃" : "mV → ℃"}
            </button>
            <button
              type="button"
              className={dir === "toRaw" ? "active" : ""}
              onClick={() => setDir("toRaw")}
            >
              {kind === "pt100" ? "℃ → Ω" : "℃ → mV"}
            </button>
          </div>
          {dir === "toEng" ? (
            <Field label={kind === "pt100" ? "电阻 Ω" : "热电势 mV"}>
              <input
                type="number"
                value={raw}
                step={0.01}
                onChange={(e) => setRaw(Number(e.target.value))}
              />
            </Field>
          ) : (
            <Field label="温度 ℃">
              <input
                type="number"
                value={temp}
                step={0.1}
                onChange={(e) => setTemp(Number(e.target.value))}
              />
            </Field>
          )}
        </div>
        <div className="panel results">
          <ResultCard
            title={dir === "toEng" ? "温度 ℃" : kind === "pt100" ? "电阻 Ω" : "mV"}
            value={String(out)}
            hint="粗算表，精密场合以厂家分度表 / 检定为准"
          />
        </div>
      </div>
    </ToolShell>
  );
}
