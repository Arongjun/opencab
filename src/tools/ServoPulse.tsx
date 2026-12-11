import { useMemo, useState } from "react";
import {
  distanceToPulses,
  electronicGear,
  pulseEquivalent,
} from "../core/servo";
import { round } from "../core/signal";
import { Field, ResultCard, ToolShell } from "../components/ToolShell";

export function ServoPulse() {
  const [lead, setLead] = useState(10);
  const [ppr, setPpr] = useState(10000);
  const [num, setNum] = useState(1);
  const [den, setDen] = useState(1);
  const [dist, setDist] = useState(100);
  const [motorPpr, setMotorPpr] = useState(131072);
  const [encPpr, setEncPpr] = useState(10000);
  const [reduction, setReduction] = useState(1);

  const eq = useMemo(
    () => round(pulseEquivalent(lead, ppr, num, den), 6),
    [lead, ppr, num, den],
  );
  const pulses = useMemo(
    () => round(distanceToPulses(dist, eq), 1),
    [dist, eq],
  );
  const gear = useMemo(
    () => electronicGear(motorPpr, encPpr, reduction),
    [motorPpr, encPpr, reduction],
  );

  return (
    <ToolShell
      id="servo-pulse"
      title="伺服 / 步进当量"
      subtitle="脉冲当量、行程脉冲数、电子齿轮比"
    >
      <div className="grid-2">
        <div className="panel">
          <h3 className="panel-title">脉冲当量</h3>
          <Field label="丝杠导程 mm/rev">
            <input
              type="number"
              value={lead}
              onChange={(e) => setLead(Number(e.target.value))}
            />
          </Field>
          <Field label="每转脉冲">
            <input
              type="number"
              value={ppr}
              onChange={(e) => setPpr(Number(e.target.value))}
            />
          </Field>
          <div className="grid-2 tight">
            <Field label="齿轮分子">
              <input
                type="number"
                value={num}
                onChange={(e) => setNum(Number(e.target.value))}
              />
            </Field>
            <Field label="齿轮分母">
              <input
                type="number"
                value={den}
                onChange={(e) => setDen(Number(e.target.value))}
              />
            </Field>
          </div>
          <Field label="目标行程 mm">
            <input
              type="number"
              value={dist}
              onChange={(e) => setDist(Number(e.target.value))}
            />
          </Field>
        </div>
        <div className="panel results">
          <ResultCard title="脉冲当量 mm/pulse" value={String(eq)} />
          <ResultCard title="所需脉冲" value={String(pulses)} />
          <h3 className="panel-title">电子齿轮</h3>
          <Field label="电机每转脉冲">
            <input
              type="number"
              value={motorPpr}
              onChange={(e) => setMotorPpr(Number(e.target.value))}
            />
          </Field>
          <Field label="负载侧每转脉冲">
            <input
              type="number"
              value={encPpr}
              onChange={(e) => setEncPpr(Number(e.target.value))}
            />
          </Field>
          <Field label="减速比">
            <input
              type="number"
              value={reduction}
              onChange={(e) => setReduction(Number(e.target.value))}
            />
          </Field>
          <ResultCard
            title="齿轮比"
            value={`${gear.numerator} / ${gear.denominator}`}
            hint={`比值 ≈ ${round(gear.ratio, 6)}`}
          />
        </div>
      </div>
    </ToolShell>
  );
}
