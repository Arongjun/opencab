import { useMemo, useState } from "react";
import { ToolShell, copyText } from "../components/ToolShell";

type Row = {
  id: string;
  tag: string;
  addr: string;
  desc: string;
  type: "DI" | "DO" | "AI" | "AO";
  ok: boolean;
  note: string;
};

const blank = (): Row => ({
  id: crypto.randomUUID(),
  tag: "",
  addr: "",
  desc: "",
  type: "DI",
  ok: false,
  note: "",
});

export function IoCheckout() {
  const [rows, setRows] = useState<Row[]>([
    {
      id: "1",
      tag: "ES001",
      addr: "I0.0",
      desc: "急停",
      type: "DI",
      ok: false,
      note: "",
    },
    {
      id: "2",
      tag: "PT101",
      addr: "IW64",
      desc: "压力变送器",
      type: "AI",
      ok: false,
      note: "",
    },
  ]);

  const done = useMemo(() => rows.filter((r) => r.ok).length, [rows]);

  const update = (id: string, patch: Partial<Row>) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const exportCsv = () => {
    const header = "位号,地址,说明,类型,已对点,备注";
    const body = rows
      .map(
        (r) =>
          `${r.tag},${r.addr},${r.desc},${r.type},${r.ok ? "Y" : "N"},${r.note}`,
      )
      .join("\n");
    void copyText(`${header}\n${body}`);
  };

  return (
    <ToolShell
      id="io-checkout"
      title="I/O 对点表"
      subtitle="现场点对点记录，可复制为 CSV"
    >
      <div className="toolbar-row">
        <span className="badge">
          进度 {done}/{rows.length}
        </span>
        <button type="button" onClick={() => setRows((r) => [...r, blank()])}>
          + 添加行
        </button>
        <button type="button" className="primary" onClick={exportCsv}>
          复制 CSV
        </button>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>位号</th>
              <th>地址</th>
              <th>说明</th>
              <th>类型</th>
              <th>对点</th>
              <th>备注</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className={r.ok ? "row-ok" : ""}>
                <td>
                  <input
                    value={r.tag}
                    onChange={(e) => update(r.id, { tag: e.target.value })}
                  />
                </td>
                <td>
                  <input
                    value={r.addr}
                    onChange={(e) => update(r.id, { addr: e.target.value })}
                  />
                </td>
                <td>
                  <input
                    value={r.desc}
                    onChange={(e) => update(r.id, { desc: e.target.value })}
                  />
                </td>
                <td>
                  <select
                    value={r.type}
                    onChange={(e) =>
                      update(r.id, {
                        type: e.target.value as Row["type"],
                      })
                    }
                  >
                    {(["DI", "DO", "AI", "AO"] as const).map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="center">
                  <input
                    type="checkbox"
                    checked={r.ok}
                    onChange={(e) => update(r.id, { ok: e.target.checked })}
                  />
                </td>
                <td>
                  <input
                    value={r.note}
                    onChange={(e) => update(r.id, { note: e.target.value })}
                  />
                </td>
                <td>
                  <button
                    type="button"
                    className="ghost danger"
                    onClick={() =>
                      setRows((prev) => prev.filter((x) => x.id !== r.id))
                    }
                  >
                    删
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ToolShell>
  );
}
