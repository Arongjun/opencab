import { useState } from "react";
import { Field, ToolShell } from "../components/ToolShell";

export function NetworkPing() {
  const [host, setHost] = useState("192.168.1.10");
  const [port, setPort] = useState(502);
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);

  async function probe() {
    setBusy(true);
    setResult("探测中…");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3000);
    const started = performance.now();
    try {
      // 浏览器无法真正 ICMP ping；用 fetch/HTTP 探测作连通性参考
      await fetch(`http://${host}:${port}/`, {
        mode: "no-cors",
        signal: ctrl.signal,
      });
      const ms = Math.round(performance.now() - started);
      setResult(
        `已向 ${host}:${port} 发起探测（耗时约 ${ms} ms）。\n说明：桌面浏览器无法做 ICMP Ping；此为端口可达性参考。PLC/Modbus 请再配合报文工具验证。`,
      );
    } catch (e) {
      const ms = Math.round(performance.now() - started);
      setResult(
        `探测 ${host}:${port} 未得到明确成功（${ms} ms）。\n${String(e)}\n可检查 IP、网线、交换机、防火墙与设备端口。`,
      );
    } finally {
      clearTimeout(timer);
      setBusy(false);
    }
  }

  return (
    <ToolShell
      id="network-ping"
      title="网口连通参考"
      subtitle="端口探测备忘（非 ICMP）。品牌连通测试模板见下方说明"
    >
      <div className="grid-2">
        <div className="panel">
          <Field label="IP">
            <input value={host} onChange={(e) => setHost(e.target.value)} />
          </Field>
          <Field label="端口">
            <input
              type="number"
              value={port}
              onChange={(e) => setPort(Number(e.target.value))}
            />
          </Field>
          <button
            type="button"
            className="primary"
            disabled={busy}
            onClick={() => void probe()}
          >
            探测
          </button>
          <div className="callout muted-box">
            常见端口：S7=102，Modbus TCP=502，西门子网页=80/443，VNC=5900。
          </div>
        </div>
        <div className="panel">
          <pre className="log">{result || "填写 IP/端口后探测"}</pre>
        </div>
      </div>
    </ToolShell>
  );
}
