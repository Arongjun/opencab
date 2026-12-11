import { useMemo, useState } from "react";
import {
  buildReadHolding,
  buildWriteSingle,
  parseHex,
  toHex,
  verifyCrc,
} from "../core/modbus";
import { Field, ResultCard, ToolShell, copyText } from "../components/ToolShell";

export function ModbusFrame() {
  const [mode, setMode] = useState<"read" | "write" | "check">("read");
  const [slave, setSlave] = useState(1);
  const [addr, setAddr] = useState(0);
  const [qty, setQty] = useState(10);
  const [value, setValue] = useState(1000);
  const [raw, setRaw] = useState("01 03 00 00 00 0A C5 CD");

  const frame = useMemo(() => {
    if (mode === "read") return buildReadHolding(slave, addr, qty);
    if (mode === "write") return buildWriteSingle(slave, addr, value);
    return null;
  }, [mode, slave, addr, qty, value]);

  const check = useMemo(() => {
    if (mode !== "check") return null;
    try {
      const bytes = parseHex(raw);
      return { ok: verifyCrc(bytes), hex: toHex(bytes), len: bytes.length };
    } catch (e) {
      return { ok: false, hex: String(e), len: 0 };
    }
  }, [mode, raw]);

  return (
    <ToolShell
      id="modbus-frame"
      title="Modbus RTU 帧工具"
      subtitle="组帧、CRC 校验，配合串口助手联调"
    >
      <div className="grid-2">
        <div className="panel">
          <div className="seg">
            {(
              [
                ["read", "读保持 FC03"],
                ["write", "写单寄存器 FC06"],
                ["check", "校验 CRC"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                className={mode === k ? "active" : ""}
                onClick={() => setMode(k)}
              >
                {label}
              </button>
            ))}
          </div>
          {mode !== "check" ? (
            <>
              <Field label="从站地址">
                <input
                  type="number"
                  value={slave}
                  onChange={(e) => setSlave(Number(e.target.value))}
                />
              </Field>
              <Field label="寄存器地址">
                <input
                  type="number"
                  value={addr}
                  onChange={(e) => setAddr(Number(e.target.value))}
                />
              </Field>
              {mode === "read" ? (
                <Field label="数量">
                  <input
                    type="number"
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                  />
                </Field>
              ) : (
                <Field label="写入值">
                  <input
                    type="number"
                    value={value}
                    onChange={(e) => setValue(Number(e.target.value))}
                  />
                </Field>
              )}
            </>
          ) : (
            <Field label="报文十六进制">
              <textarea
                rows={4}
                value={raw}
                onChange={(e) => setRaw(e.target.value)}
              />
            </Field>
          )}
        </div>
        <div className="panel results">
          {frame ? (
            <>
              <ResultCard title="RTU 帧" value={toHex(frame)} />
              <button
                type="button"
                className="primary"
                onClick={() => copyText(toHex(frame))}
              >
                复制帧
              </button>
            </>
          ) : null}
          {check ? (
            <ResultCard
              title="CRC"
              value={check.ok ? "通过" : "失败"}
              hint={`${check.hex}（${check.len} 字节）`}
            />
          ) : null}
        </div>
      </div>
    </ToolShell>
  );
}
