<p align="center">
  <img src="public/opencab.svg" width="72" height="72" alt="OpenCab" />
</p>

<h1 align="center">开柜 OpenCab</h1>

<p align="center">
  <strong>打开电柜，打开工具</strong><br/>
  开源工控工具箱 · PLC · 仪表 · 接线 · 电气计算<br/>
  <em>Built for Chinese automation / I&C engineers — no ads, no points.</em>
</p>

<p align="center">
  <a href="#功能"><img src="https://img.shields.io/badge/tools-18+-14B8A6?style=flat-square" alt="tools" /></a>
  <a href="#技术栈"><img src="https://img.shields.io/badge/Tauri-2-FFC131?style=flat-square" alt="tauri" /></a>
  <a href="#技术栈"><img src="https://img.shields.io/badge/React-TypeScript-61DAFB?style=flat-square" alt="react" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="license" /></a>
</p>

---

## 为什么做开柜？

市面上不少「PLC 调试神器」首页是广告、积分和杀软弹窗。开柜把精力放回柜旁真正要用的东西：

- **仪控**：4–20 mA 换算、热电阻/热电偶粗算、回路检查清单  
- **现场**：I/O 对点表（可复制 CSV）、线色与接线备忘  
- **通讯**：串口助手（Web Serial）、Modbus RTU 组帧/CRC、网口探测参考  
- **电气 / 运动**：功率电流、电缆压降、伺服脉冲当量  
- **PLC**：指令速查与通讯参数模板  

## 功能

| 分区 | 工具 |
|------|------|
| 通讯调试 | 串口助手、网口连通、Modbus 帧、品牌连通模板 |
| 运动控制 | 伺服/步进当量与电子齿轮 |
| 电气计算 | 功率电流、电缆压降/载流 |
| 电工百宝箱 | 线色速查、电气符号（骨架） |
| 仪表仪控 | 4–20 mA、热电阻热电偶 |
| PLC·HMI | 指令速查、HMI 检查（骨架） |
| 现场调试 | I/O 对点、仪表回路检查 |
| 资源中心 | 工控翻译、资源导航 |

## 技术栈

- **Tauri 2** — 轻量桌面壳（Windows WebView2）  
- **React + TypeScript + Vite** — 界面与工具  
- **Zustand** — 收藏 / 最近 / 主题  
- 计算逻辑在 `src/core/`，可单测、易贡献  

## 快速开始

```bash
# 需要：Node 18+
# 本地打桌面包额外需要：Rust + Visual Studio C++ 生成工具（Windows）
npm install
npm run dev          # 浏览器预览 UI（可先这样体验）
npm run tauri dev    # 桌面应用
npm test
```

## 打包安装包（推荐用 GitHub Actions）

本机没有 MSVC 也没关系——仓库已配置云端打包：

| 工作流 | 作用 | 怎么触发 |
|--------|------|----------|
| **Build Windows** | 打 Windows `.msi` / `.exe`，上传 Artifact | 推 `main`，或 Actions 里手动 Run |
| **Release** | 多平台打包并创建 GitHub Release 草稿 | 打 tag：`git tag v0.1.0 && git push --tags`，或手动 Run |
| **CI** | 跑测试 + 前端构建 | 每次 PR / push |

**第一次使用：**

1. 把代码推到 GitHub（公开仓库免费额度够用）
2. 仓库 **Settings → Actions → General → Workflow permissions** 选 **Read and write permissions**（Release 需要）
3. 打开 **Actions → Build Windows → Run workflow**
4. 跑完后进该次运行页面，下载 **opencab-windows** Artifact

正式发版：

```bash
git tag v0.1.0
git push origin v0.1.0
```

然后在 **Releases** 草稿里检查安装包并点 Publish。  
未签名的 Windows 安装包可能被 SmartScreen 拦截，点「仍要运行」即可；后续可再配代码签名。

## 截图 / 品牌

品牌资源见 [`assets/brand/`](assets/brand/)。Logo 主题：半开电柜 + 信号波。

## 路线图

见 [`docs/plans/2026-03-27-opencab-design.md`](docs/plans/2026-03-27-opencab-design.md)。欢迎按模块提 PR。

## 贡献

请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。新增工具只需注册到 `src/tools/registry.tsx`。

## License

[MIT](LICENSE) © OpenCab Contributors

---

> 免责声明：电气/仪表计算结果为工程估算，正式选型与计量请以规范、厂家资料与检定为准。
