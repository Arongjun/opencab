import { useMemo, useState } from "react";
import { TRANSLATIONS } from "../data/resources";
import { Field, ToolShell } from "../components/ToolShell";

export function Translation() {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return TRANSLATIONS;
    return TRANSLATIONS.filter(
      (t) =>
        t.zh.toLowerCase().includes(s) || t.en.toLowerCase().includes(s),
    );
  }, [q]);

  return (
    <ToolShell
      id="translation"
      title="工控翻译"
      subtitle="PLC / HMI / 仪表常用中英对照"
    >
      <Field label="搜索">
        <input
          value={q}
          placeholder="变送器 / Interlock / HMI…"
          onChange={(e) => setQ(e.target.value)}
        />
      </Field>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>中文</th>
              <th>English</th>
            </tr>
          </thead>
          <tbody>
            {list.map((t) => (
              <tr key={t.zh}>
                <td>{t.zh}</td>
                <td>{t.en}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ToolShell>
  );
}
