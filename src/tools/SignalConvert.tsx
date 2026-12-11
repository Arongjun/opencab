import { useMemo, useState } from "react";
import {
  engToMA,
  mAToEng,
  absoluteError,
  round,
} from "../core/signal";
import { Field, ResultCard, ToolShell, copyText } from "../components/ToolShell";

export function SignalConvert() {
  const [mode, setMode] = useState<"mA" | "eng">("mA");
  const [mA, setMA] = useState(12);
  const [eng, setEng] = useState(50);
  const [engMin, setEngMin] = useState(0);
  const [engMax, setEngMax] = useState(100);
  const [sigMin, setSigMin] = useState(4);
  const [sigMax, setSigMax] = useState(20);
  const [acc, setAcc] = useState(0.2);

  const out = useMemo(() => {
    if (mode === "mA") {
      return round(mAToEng(mA, engMin, engMax, sigMin, sigMax), 4);
    }
    return round(engToMA(eng, engMin, engMax, sigMin, sigMax), 4);
  }, [mode, mA, eng, engMin, engMax, sigMin, sigMax]);

  const err = round(absoluteError(engMax - engMin, acc), 4);

  return (
    <ToolShell
      id="signal-4-20"
      title="信号换算 4–20 mA"
      subtitle="电流信号 ↔ 工程量，仪控柜旁最常用"
    >
      <div className="grid-2">
        <div className="panel">
          <div className="seg">
            <button
              type="button"
              className={mode === "mA" ? "active" : ""}
              onClick={() => setMode("mA")}
            >
              mA → 工程量
            </button>
            <button
              type="button"
              className={mode === "eng" ? "active" : ""}
              onClick={() => setMode("eng")}
            >
              工程量 → mA
            </button>
          </div>
          {mode === "mA" ? (
            <Field label="电流 (mA)">
              <input
                type="number"
                value={mA}
                step={0.01}
                onChange={(e) => setMA(Number(e.target.value))}
              />
            </Field>
          ) : (
            <Field label="工程量">
              <input
                type="number"
                value={eng}
                step={0.01}
                onChange={(e) => setEng(Number(e.target.value))}
              />
            </Field>
          )}
          <div className="grid-2 tight">
            <Field label="量程下限">
              <input
                type="number"
                value={engMin}
                onChange={(e) => setEngMin(Number(e.target.value))}
              />
            </Field>
            <Field label="量程上限">
              <input
                type="number"
                value={engMax}
                onChange={(e) => setEngMax(Number(e.target.value))}
              />
            </Field>
            <Field label="信号下限 mA">
              <input
                type="number"
                value={sigMin}
                onChange={(e) => setSigMin(Number(e.target.value))}
              />
            </Field>
            <Field label="信号上限 mA">
              <input
                type="number"
                value={sigMax}
                onChange={(e) => setSigMax(Number(e.target.value))}
              />
            </Field>
            <Field label="精度 %FS">
              <input
                type="number"
                value={acc}
                step={0.01}
                onChange={(e) => setAcc(Number(e.target.value))}
              />
            </Field>
          </div>
        </div>
        <div className="panel results">
          <ResultCard
            title={mode === "mA" ? "工程量" : "电流 mA"}
            value={String(out)}
            hint={
              mode === "mA"
                ? `${mA} mA → 量程 ${engMin}~${engMax}`
                : `${eng} → ${sigMin}~${sigMax} mA`
            }
          />
          <ResultCard
            title="绝对误差估算"
            value={`±${err}`}
            hint={`${acc}% FS × 量程跨度`}
          />
          <button
            type="button"
            className="primary"
            onClick={() =>
              copyText(
                mode === "mA"
                  ? `${mA} mA = ${out} (量程 ${engMin}~${engMax})`
                  : `${eng} = ${out} mA (量程 ${engMin}~${engMax})`,
              )
            }
          >
            复制结果
          </button>
        </div>
      </div>
    </ToolShell>
  );
}
