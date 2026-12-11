import { useEffect, useRef, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import {
  buildRead,
  buildWriteSingleCoil,
  buildWriteSingleRegister,
  expectedRtuLength,
  parseRtuResponse,
  regsToFloat,
  rtuToTcp,
  tcpToRtu,
  toHex,
  toSigned16,
  type WordOrder,
} from "../core/modbus";

type Parity = "none" | "even" | "odd";
type Link = "rtu" | "tcp";
type ReadFc = 1 | 2 | 3 | 4;

type PortLike = {
  open: (opts: {
    baudRate: number;
    dataBits?: 7 | 8;
    stopBits?: 1 | 2;
    parity?: Parity;
  }) => Promise<void>;
  close: () => Promise<void>;
  readable: ReadableStream<Uint8Array> | null;
  writable: WritableStream<Uint8Array> | null;
};

type LogLine = {
  t: string;
  dir: "TX" | "RX" | "ERR" | "SYS";
  text: string;
};

const FUNCS: { id: ReadFc; label: string }[] = [
  { id: 3, label: "03 保持寄存器" },
  { id: 4, label: "04 输入寄存器" },
  { id: 1, label: "01 线圈" },
  { id: 2, label: "02 离散输入" },
];

function now() {
  const d = new Date();
  return d.toLocaleTimeString("zh-CN", { hour12: false }) + "." + String(d.getMilliseconds()).padStart(3, "0");
}

async function readRtu(port: PortLike, timeoutMs: number): Promise<number[]> {
  const reader = port.readable?.getReader();
  if (!reader) throw new Error("串口不可读");
  const buf: number[] = [];
  const deadline = Date.now() + timeoutMs;
  try {
    while (Date.now() < deadline) {
      const remain = Math.max(20, deadline - Date.now());
      const chunk = await Promise.race([
        reader.read(),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), remain)),
      ]);
      if (chunk === null) break;
      if (chunk.done) break;
      if (chunk.value) buf.push(...chunk.value);
      const need = expectedRtuLength(buf);
      if (need != null && buf.length >= need) break;
    }
  } finally {
    reader.releaseLock();
  }
  if (!buf.length) throw new Error("超时，无从站应答");
  return buf;
}

export function ModbusFrame() {
  const [link, setLink] = useState<Link>("tcp");
  const [slave, setSlave] = useState(1);
  const [host, setHost] = useState("192.168.1.10");
  const [port, setPort] = useState(502);
  const [baud, setBaud] = useState(9600);
  const [parity, setParity] = useState<Parity>("none");
  const [dataBits, setDataBits] = useState<7 | 8>(8);
  const [stopBits, setStopBits] = useState<1 | 2>(1);
  const [fc, setFc] = useState<ReadFc>(3);
  const [start, setStart] = useState(0);
  const [qty, setQty] = useState(10);
  const [period, setPeriod] = useState(1000);
  const [timeout, setTimeoutMs] = useState(800);
  const [order, setOrder] = useState<WordOrder>("ABCD");
  const [fmt, setFmt] = useState<"dec" | "hex" | "bin">("dec");
  const [base, setBase] = useState<0 | 1>(0);
  const [connected, setConnected] = useState(false);
  const [polling, setPolling] = useState(false);
  const [busy, setBusy] = useState(false);
  const [regs, setRegs] = useState<number[]>([]);
  const [bits, setBits] = useState<boolean[]>([]);
  const [status, setStatus] = useState("未连接");
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [editAddr, setEditAddr] = useState<number | null>(null);
  const [editVal, setEditVal] = useState("");
  const portRef = useRef<PortLike | null>(null);
  const timer = useRef<number | null>(null);
  const inflight = useRef(false);

  const isReg = fc === 3 || fc === 4;

  function showVal(v: number) {
    if (fmt === "hex") return v.toString(16).toUpperCase().padStart(4, "0");
    if (fmt === "bin") return v.toString(2).padStart(16, "0");
    return String(v);
  }
  const serialOk = typeof navigator !== "undefined" && "serial" in navigator;

  function log(dir: LogLine["dir"], text: string) {
    setLogs((prev) => [{ t: now(), dir, text }, ...prev].slice(0, 200));
  }

  useEffect(() => {
    return () => {
      if (timer.current) window.clearInterval(timer.current);
      void portRef.current?.close().catch(() => undefined);
    };
  }, []);

  async function connect() {
    if (link === "tcp") {
      setConnected(true);
      setStatus(`TCP ${host}:${port}  从站 ${slave}`);
      log("SYS", `TCP 目标 ${host}:${port}，发送时建立连接`);
      return;
    }
    if (!navigator.serial) {
      log("ERR", "当前环境没有 Web Serial，请用桌面版或 Edge/Chrome");
      return;
    }
    try {
      const p = (await navigator.serial.requestPort()) as PortLike;
      await p.open({ baudRate: baud, dataBits, stopBits, parity });
      portRef.current = p;
      setConnected(true);
      setStatus(`RTU 已打开  ${baud} ${dataBits}${parity?.[0]?.toUpperCase() ?? "N"}${stopBits}  从站 ${slave}`);
      log("SYS", "串口已打开");
    } catch (e) {
      log("ERR", String(e));
    }
  }

  async function disconnect() {
    stopPoll();
    try {
      await portRef.current?.close();
    } catch {
      /* ignore */
    }
    portRef.current = null;
    setConnected(false);
    setStatus("未连接");
    log("SYS", "已断开");
  }

  async function exchange(frame: number[]): Promise<number[]> {
    log("TX", toHex(frame));
    const t0 = performance.now();
    if (link === "rtu") {
      const p = portRef.current;
      if (!p?.writable) throw new Error("串口未打开");
      const writer = p.writable.getWriter();
      try {
        await writer.write(new Uint8Array(frame));
      } finally {
        writer.releaseLock();
      }
      const rx = await readRtu(p, timeout);
      log("RX", `${toHex(rx)}  ${Math.round(performance.now() - t0)} ms`);
      return rx;
    }
    const { adu } = rtuToTcp(frame);
    const rxTcp = await invoke<number[]>("modbus_tcp_exchange", {
      host,
      port,
      payload: adu,
      timeoutMs: timeout,
    });
    const rx = tcpToRtu(rxTcp);
    log("RX", `${toHex(rx)}  ${Math.round(performance.now() - t0)} ms`);
    return rx;
  }

  async function readOnce() {
    if (inflight.current) return;
    inflight.current = true;
    setBusy(true);
    try {
      const frame = buildRead(slave, fc, start, qty);
      const rx = await exchange(frame);
      const parsed = parseRtuResponse(rx);
      if (parsed.exception) {
        setStatus(`异常：${parsed.summary}`);
        return;
      }
      if (parsed.registers) {
        setRegs(parsed.registers);
        setBits([]);
      }
      if (parsed.bits) {
        setBits(parsed.bits.slice(0, qty));
        setRegs([]);
      }
      setStatus(`${parsed.summary} · ${link.toUpperCase()} · 从站 ${slave}`);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setStatus(msg);
      log("ERR", msg);
    } finally {
      inflight.current = false;
      setBusy(false);
    }
  }

  function startPoll() {
    if (timer.current) window.clearInterval(timer.current);
    setPolling(true);
    void readOnce();
    timer.current = window.setInterval(() => void readOnce(), Math.max(200, period));
  }

  function stopPoll() {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
    setPolling(false);
  }

  async function writeRegister(addr: number, value: number) {
    stopPoll();
    try {
      const frame = buildWriteSingleRegister(slave, addr, value & 0xffff);
      const rx = await exchange(frame);
      const parsed = parseRtuResponse(rx);
      setStatus(parsed.summary);
      await readOnce();
    } catch (e) {
      log("ERR", String(e));
    }
  }

  async function writeCoil(addr: number, on: boolean) {
    stopPoll();
    try {
      const frame = buildWriteSingleCoil(slave, addr, on);
      const rx = await exchange(frame);
      setStatus(parseRtuResponse(rx).summary);
      await readOnce();
    } catch (e) {
      log("ERR", String(e));
    }
  }

  return (
    <div className="mb">
      <header className="mb-head">
        <div>
          <h1>Modbus 主站</h1>
          <p>{status}</p>
        </div>
        <div className="mb-link">
          <button type="button" className={link === "tcp" ? "on" : ""} onClick={() => setLink("tcp")}>
            TCP
          </button>
          <button type="button" className={link === "rtu" ? "on" : ""} onClick={() => setLink("rtu")}>
            RTU
          </button>
        </div>
      </header>

      <section className="mb-bar">
        <label>
          从站
          <input type="number" min={0} max={247} value={slave} onChange={(e) => setSlave(Number(e.target.value))} />
        </label>
        {link === "tcp" ? (
          <>
            <label>
              IP
              <input value={host} onChange={(e) => setHost(e.target.value)} />
            </label>
            <label>
              端口
              <input type="number" value={port} onChange={(e) => setPort(Number(e.target.value))} />
            </label>
          </>
        ) : (
          <>
            <label>
              波特率
              <select value={baud} onChange={(e) => setBaud(Number(e.target.value))} disabled={connected}>
                {[9600, 19200, 38400, 57600, 115200].map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </label>
            <label>
              校验
              <select
                value={parity}
                disabled={connected}
                onChange={(e) => setParity(e.target.value as Parity)}
              >
                <option value="none">无 N</option>
                <option value="even">偶 E</option>
                <option value="odd">奇 O</option>
              </select>
            </label>
            <label>
              数据位
              <select
                value={dataBits}
                disabled={connected}
                onChange={(e) => setDataBits(Number(e.target.value) as 7 | 8)}
              >
                <option value={8}>8</option>
                <option value={7}>7</option>
              </select>
            </label>
            <label>
              停止位
              <select
                value={stopBits}
                disabled={connected}
                onChange={(e) => setStopBits(Number(e.target.value) as 1 | 2)}
              >
                <option value={1}>1</option>
                <option value={2}>2</option>
              </select>
            </label>
          </>
        )}
        {!connected ? (
          <button type="button" className="primary" onClick={() => void connect()}>
            {link === "rtu" ? "选择串口并连接" : "连接"}
          </button>
        ) : (
          <button type="button" onClick={() => void disconnect()}>
            断开
          </button>
        )}
        {link === "rtu" && !serialOk ? <span className="mb-warn">需 WebView2 / Chrome 串口权限</span> : null}
      </section>

      <section className="mb-bar">
        <label>
          功能
          <select value={fc} onChange={(e) => setFc(Number(e.target.value) as ReadFc)}>
            {FUNCS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          起始地址
          <input type="number" min={0} value={start} onChange={(e) => setStart(Number(e.target.value))} />
        </label>
        <label>
          数量
          <input type="number" min={1} max={125} value={qty} onChange={(e) => setQty(Number(e.target.value))} />
        </label>
        <label>
          周期 ms
          <input type="number" min={200} step={100} value={period} onChange={(e) => setPeriod(Number(e.target.value))} />
        </label>
        <label>
          超时 ms
          <input type="number" min={200} value={timeout} onChange={(e) => setTimeoutMs(Number(e.target.value))} />
        </label>
        <label>
          数据格式
          <select value={fmt} onChange={(e) => setFmt(e.target.value as "dec" | "hex" | "bin")}>
            <option value="dec">十进制</option>
            <option value="hex">十六进制</option>
            <option value="bin">二进制</option>
          </select>
        </label>
        <label>
          基址
          <select value={base} onChange={(e) => setBase(Number(e.target.value) as 0 | 1)}>
            <option value={0}>0</option>
            <option value={1}>1</option>
          </select>
        </label>
        {isReg ? (
          <label>
            字序
            <select value={order} onChange={(e) => setOrder(e.target.value as WordOrder)}>
              <option value="ABCD">ABCD</option>
              <option value="CDAB">CDAB</option>
              <option value="BADC">BADC</option>
              <option value="DCBA">DCBA</option>
            </select>
          </label>
        ) : null}
        <button type="button" className="primary" disabled={!connected || busy} onClick={() => void readOnce()}>
          读/写
        </button>
        {!polling ? (
          <button type="button" disabled={!connected} onClick={startPoll}>
            扫描
          </button>
        ) : (
          <button type="button" onClick={stopPoll}>
            停止
          </button>
        )}
      </section>

      <div className="mb-split">
        <div className="mb-table-wrap">
          <table className="mb-table">
            <thead>
              {isReg ? (
                <tr>
                  <th>地址</th>
                  <th>值</th>
                  <th>有符号</th>
                  <th>Float32</th>
                  <th />
                </tr>
              ) : (
                <tr>
                  <th>地址</th>
                  <th>状态</th>
                  <th>写入</th>
                </tr>
              )}
            </thead>
            <tbody>
              {isReg
                ? regs.map((v, i) => {
                    const addr = start + i;
                    const shown = addr + base;
                    const next = regs[i + 1];
                    const floatText =
                      next == null ? "—" : regsToFloat(v, next, order).toFixed(4);
                    return (
                      <tr key={addr}>
                        <td className="addr">{shown}</td>
                        <td>{showVal(v)}</td>
                        <td className="dim">{toSigned16(v)}</td>
                        <td className="dim">{floatText}</td>
                        <td>
                          {editAddr === addr ? (
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                const n = Number(editVal);
                                setEditAddr(null);
                                if (!Number.isNaN(n)) void writeRegister(addr, n);
                              }}
                            >
                              <input
                                autoFocus
                                className="mb-edit"
                                value={editVal}
                                onChange={(e) => setEditVal(e.target.value)}
                                onBlur={() => setEditAddr(null)}
                              />
                            </form>
                          ) : (
                            <button
                              type="button"
                              className="mb-write"
                              disabled={!connected || fc === 4}
                              title={fc === 4 ? "输入寄存器只读" : "写单个寄存器 FC06"}
                              onClick={() => {
                                setEditAddr(addr);
                                setEditVal(String(v));
                              }}
                            >
                              改
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                : bits.map((on, i) => {
                    const addr = start + i;
                    return (
                      <tr key={addr}>
                        <td className="addr">{addr + base}</td>
                        <td>
                          <span className={on ? "coil on" : "coil"}>{on ? "ON" : "OFF"}</span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="mb-write"
                            disabled={!connected || fc === 2}
                            onClick={() => void writeCoil(addr, !on)}
                          >
                            翻转
                          </button>
                        </td>
                      </tr>
                    );
                  })}
              {(isReg ? regs.length : bits.length) === 0 ? (
                <tr>
                  <td colSpan={isReg ? 5 : 3} className="empty">
                    连接后点「读一次」。寄存器点「改」回车写入；线圈点「翻转」。
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
        <aside className="mb-log">
          <div className="mb-log-head">
            <span>总线监视</span>
            <button type="button" onClick={() => setLogs([])}>
              清空
            </button>
          </div>
          <ol>
            {logs.map((l, i) => (
              <li key={`${l.t}-${i}`} className={`d-${l.dir.toLowerCase()}`}>
                <span>{l.t}</span>
                <b>{l.dir}</b>
                <code>{l.text}</code>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}
