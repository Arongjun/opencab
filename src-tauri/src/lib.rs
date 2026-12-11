#[tauri::command]
fn app_info() -> serde_json::Value {
    serde_json::json!({
        "name": "开柜 OpenCab",
        "version": env!("CARGO_PKG_VERSION"),
        "slogan": "打开电柜，打开工具"
    })
}

/// 发送一帧 Modbus TCP ADU，按 MBAP 长度读完整响应。
#[tauri::command]
fn modbus_tcp_exchange(
    host: String,
    port: u16,
    payload: Vec<u8>,
    timeout_ms: u64,
) -> Result<Vec<u8>, String> {
    use std::io::{Read, Write};
    use std::net::{TcpStream, ToSocketAddrs};
    use std::time::Duration;

    let timeout = Duration::from_millis(timeout_ms.max(200));
    let addr = format!("{host}:{port}")
        .to_socket_addrs()
        .map_err(|e| format!("地址解析失败: {e}"))?
        .next()
        .ok_or_else(|| format!("无法解析 {host}:{port}"))?;

    let mut stream = TcpStream::connect_timeout(&addr, timeout)
        .map_err(|e| format!("连接 {host}:{port} 失败: {e}"))?;
    stream
        .set_read_timeout(Some(timeout))
        .map_err(|e| e.to_string())?;
    stream
        .set_write_timeout(Some(timeout))
        .map_err(|e| e.to_string())?;
    stream
        .write_all(&payload)
        .map_err(|e| format!("发送失败: {e}"))?;

    let mut header = [0u8; 7];
    stream
        .read_exact(&mut header)
        .map_err(|e| format!("读响应头失败: {e}"))?;
    let len = u16::from_be_bytes([header[4], header[5]]) as usize;
    if len == 0 || len > 260 {
        return Err(format!("非法 MBAP 长度 {len}"));
    }
    let rest = len.saturating_sub(1);
    let mut body = vec![0u8; rest];
    if rest > 0 {
        stream
            .read_exact(&mut body)
            .map_err(|e| format!("读响应体失败: {e}"))?;
    }
    let mut out = header.to_vec();
    out.extend(body);
    Ok(out)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![app_info, modbus_tcp_exchange])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
