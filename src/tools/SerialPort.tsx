import { useEffect, useRef, useState } from "react";
import { Field, ToolShell } from "../components/ToolShell";

type SerialPortLike = {
  open: (opts: { baudRate: number }) => Promise<void>;
  close: () => Promise<void>;
  readable: ReadableStream<Uint8Array> | null;
  writable: WritableStream<Uint8Array> | null;
};

declare global {
  interface Navigator {
    serial?: {
      requestPort: () => Promise<SerialPortLike>;
    };
  }
}

export function SerialPortTool() {
  const supported = typeof navigator !== "undefined" && !!navigator.serial;
  const [baud, setBaud] = useState(9600);
  const [connected, setConnected] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const [tx, setTx] = useState("01 03 00 00 00 01");
  const portRef = useRef<SerialPortLike | null>(null);
  const readerRef = useRef<ReadableStreamDefaultReader<Uint8Array> | null>(
    null,
  );

  const append = (line: string) =>
    setLog((l) => [`[${new Date().toLocaleTimeString()}] ${line}`, ...l].slice(0, 200));

  useEffect(() => {
    return () => {
      void disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function connect() {
    if (!navigator.serial) return;
    try {
      const port = await navigator.serial.requestPort();
      await port.open({ baudRate: baud });
      portRef.current = port;
      setConnected(true);
      append(`已打开串口，波特率 ${baud}`);
      const reader = port.readable?.getReader();
      if (!reader) return;
      readerRef.current = reader;
      void (async () => {
        try {
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            if (value) {
              const hex = [...value]
                .map((b) => b.toString(16).padStart(2, "0"))
                .join(" ");
              append(`RX ${hex}`);
            }
          }
        } catch {
          append("读取结束");
        }
      })();
    } catch (e) {
      append(`打开失败: ${String(e)}`);
    }
  }

  async function disconnect() {
    try {
      await readerRef.current?.cancel();
      readerRef.current = null;
      await portRef.current?.close();
    } catch {
      /* ignore */
    }
    portRef.current = null;
    setConnected(false);
  }

  async function send() {
    const port = portRef.current;
    if (!port?.writable) return;
    const parts = tx.trim().split(/\s+/).filter(Boolean);
    const bytes = new Uint8Array(
      parts.map((p) => {
        const n = parseInt(p, 16);
        if (Number.isNaN(n)) throw new Error(p);
        return n;
      }),
    );
    const writer = port.writable.getWriter();
    try {
      await writer.write(bytes);
      append(`TX ${[...bytes].map((b) => b.toString(16).padStart(2, "0")).join(" ")}`);
    } finally {
      writer.releaseLock();
    }
  }

  return (
    <ToolShell
      id="serial-port"
      title="串口助手"
      subtitle="基于 Web Serial（Edge/Chrome / WebView2）"
    >
      {!supported ? (
        <div className="callout">
          当前环境不支持 Web Serial。请用 Edge/Chrome 打开，或在 Tauri
          桌面版（WebView2）中使用。
        </div>
      ) : null}
      <div className="grid-2">
        <div className="panel">
          <Field label="波特率">
            <select
              value={baud}
              disabled={connected}
              onChange={(e) => setBaud(Number(e.target.value))}
            >
              {[1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200].map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </Field>
          <div className="toolbar-row">
            {!connected ? (
              <button type="button" className="primary" onClick={() => void connect()}>
                选择并打开串口
              </button>
            ) : (
              <button type="button" onClick={() => void disconnect()}>
                断开
              </button>
            )}
          </div>
          <Field label="发送（十六进制）">
            <input value={tx} onChange={(e) => setTx(e.target.value)} />
          </Field>
          <button
            type="button"
            className="primary"
            disabled={!connected}
            onClick={() => void send().catch((e) => append(String(e)))}
          >
            发送
          </button>
        </div>
        <div className="panel">
          <h3 className="panel-title">收发日志</h3>
          <pre className="log">{log.join("\n") || "等待数据…"}</pre>
        </div>
      </div>
    </ToolShell>
  );
}
