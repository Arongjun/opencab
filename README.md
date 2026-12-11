<p align="center">
  <img src="assets/brand/readme-banner.jpg" alt="开柜 OpenCab" width="100%" />
</p>

<p align="center">
  <img src="public/opencab.svg" width="64" height="64" alt="OpenCab" />
</p>

<h1 align="center">开柜 OpenCab</h1>

<p align="center">
  <b>打开电柜，打开工具</b><br/>
  面向仪控 / 电气 / 自动化现场的工控工具箱<br/>
  <i>No ads · No points · Offline-first</i>
</p>

<p align="center">
  <a href="https://github.com/Arongjun/opencab/releases"><img src="https://img.shields.io/github/v/release/Arongjun/opencab?style=for-the-badge&color=14b8a6" alt="release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-PolyForm%20NC-important?style=for-the-badge" alt="license" /></a>
  <a href="https://github.com/Arongjun/opencab/actions"><img src="https://img.shields.io/github/actions/workflow/status/Arongjun/opencab/build-windows.yml?style=for-the-badge&label=Windows%20Build" alt="build" /></a>
</p>

<p align="center">
  <a href="https://github.com/Arongjun/opencab/releases/latest">⬇️ 下载 Windows 安装包</a>
  ·
  <a href="#赞赏支持">赞赏支持</a>
  ·
  <a href="#许可协议">许可协议</a>
</p>

---

## 为什么做开柜？

市面上不少「PLC 调试神器」首页是广告、积分和杀软弹窗。开柜把精力放回柜旁真正要用的东西：

- **仪控**：4–20 mA、热电阻/热电偶、回路检查  
- **现场**：I/O 对点表、线色与接线备忘  
- **通讯**：串口助手、Modbus RTU 组帧/CRC、网口探测  
- **电气 / 运动**：功率电流、电缆压降、伺服脉冲当量  
- **PLC**：指令速查与通讯模板  

## 功能矩阵

| 分区 | 工具 |
|------|------|
| 通讯调试 | 串口助手、网口连通、Modbus 帧、品牌连通模板 |
| 运动控制 | 伺服/步进当量与电子齿轮 |
| 电气计算 | 功率电流、电缆压降/载流 |
| 电工百宝箱 | 线色速查、电气符号（骨架） |
| 仪表仪控 | 4–20 mA、热电阻热电偶 |
| PLC·HMI | 指令速查、HMI 检查（骨架） |
| 现场调试 | I/O 对点、仪表回路检查 |
| 资源中心 | 工控翻译、资源导航、**关于与赞赏** |

## 安装说明（Windows）

推荐下载 Release 中的 **`OpenCab_x.x.x_x64-setup.exe`（NSIS）**：

- 默认中文安装界面  
- 可选择：**仅当前用户**（`%LOCALAPPDATA%\OpenCab`，免管理员）或 **所有用户**（`Program Files\OpenCab`）  
- 开始菜单文件夹：`开柜 OpenCab`  
- 未代码签名时 SmartScreen 可能提示，选择「仍要运行」即可  

```bash
npm install
npm run dev          # 浏览器预览
npm run tauri dev    # 桌面开发
npm test
```

## 技术栈

Tauri 2 · React · TypeScript · Vite · Zustand  

## 赞赏支持

如果开柜帮到你的现场工作，欢迎扫码请作者喝杯咖啡：

<p align="center">
  <img src="assets/brand/wechat-sponsor.jpg" alt="薛定谔的猫 的赞赏码" width="320" />
</p>

<p align="center"><b>感谢，你的支持就是我的动力！</b><br/>薛定谔的猫 的赞赏码</p>

应用内路径：**资源中心 → 关于与赞赏**

## 许可协议

本项目采用 **[PolyForm Noncommercial License 1.0.0](LICENSE)**：

- ✅ 个人学习、研究、教学、评估、非营利非商业使用  
- ❌ **禁止商用**（售卖、捆绑销售、作为商业产品核心组件等）  
- ⚠️ 分发/修改时必须**保留版权声明与署名来源**，不得删除或更换作者信息  

完整条款见 [LICENSE](LICENSE)。官方说明：https://polyformproject.org/licenses/noncommercial/1.0.0/

## 贡献

请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。新增工具注册到 `src/tools/registry.tsx`。

---

> 免责声明：电气/仪表计算结果为工程估算，正式选型与计量请以规范、厂家资料与检定为准。
