# 贡献指南 · Contributing

感谢参与 **开柜 OpenCab**。

## 开发

```bash
npm install
npm run dev          # 仅前端
npm run tauri dev    # 桌面壳
npm test
npm run build
```

## 新增工具

1. 在 `src/core/` 放可单测的纯计算逻辑（如有）
2. 在 `src/tools/` 写 React 工具页
3. 在 `src/tools/registry.tsx` 注册：`id / name / category / keywords`
4. 为 `core` 补充单元测试

## 提交

- 中文或英文 commit message 均可，说清楚「为什么」
- 不要提交广告、积分、杀软白名单诱导相关内容
- 计算类请注明公式假设与适用范围

## 行为准则

尊重现场工程师与学生贡献者。Issue / PR 讨论对事不对人。
