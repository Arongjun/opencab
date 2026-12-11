import { useMemo, useState } from "react";
import { COMM_TEMPLATES, INSTRUCTIONS } from "../data/plcInstructions";
import { Field, ToolShell } from "../components/ToolShell";

export function PlcInstructions() {
  const [q, setQ] = useState("");
  const [brand, setBrand] = useState("全部");

  const brands = useMemo(
    () => ["全部", ...Array.from(new Set(INSTRUCTIONS.map((i) => i.brand)))],
    [],
  );

  const list = INSTRUCTIONS.filter((i) => {
    if (brand !== "全部" && i.brand !== brand) return false;
    if (!q.trim()) return true;
    const s = `${i.code} ${i.name} ${i.note}`.toLowerCase();
    return s.includes(q.trim().toLowerCase());
  });

  return (
    <ToolShell
      id="plc-instructions"
      title="PLC 指令速查"
      subtitle="西门子 / 三菱 / 汇川常用指令与通讯模板"
    >
      <div className="toolbar-row">
        <Field label="搜索">
          <input
            value={q}
            placeholder="TON / MOV / 边沿…"
            onChange={(e) => setQ(e.target.value)}
          />
        </Field>
        <Field label="品牌">
          <select value={brand} onChange={(e) => setBrand(e.target.value)}>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>品牌</th>
              <th>指令</th>
              <th>名称</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            {list.map((i) => (
              <tr key={`${i.brand}-${i.code}`}>
                <td>{i.brand}</td>
                <td>
                  <code>{i.code}</code>
                </td>
                <td>{i.name}</td>
                <td>{i.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card-grid" style={{ marginTop: 16 }}>
        {COMM_TEMPLATES.map((t) => (
          <div key={t.name} className="panel">
            <h3 className="panel-title">{t.name}</h3>
            <ul className="bullet-list">
              {t.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </ToolShell>
  );
}
