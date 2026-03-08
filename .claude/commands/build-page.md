---
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
description: 将占位页面替换为完整功能页面
---

## Context

- 路由结构: !`ls app/*/page.tsx`
- 现有组件: !`ls components/`
- 现有图表: !`ls components/charts/`
- 数据源: `data/berkshire.ts`

## Your task

用户会指定一个路由（如 `/assets`、`/comparison`）。

按以下步骤执行：

1. 读取目标页面当前内容，确认是否为占位符
2. 参考已完成页面的设计风格（特别是 `/financials` 和首页 `/`）
3. 确认页面需要展示的数据和图表
4. 设计页面布局：
   - 顶部：页面标题 + 描述
   - 中部：图表区域（如有需要可创建新图表组件）
   - 下部：数据表格
   - 统一使用 berk 调色板和卡片样式
5. 如果需要新数据，先在 `data/berkshire.ts` 中添加
6. 如果需要新图表，按 `new-chart` 命令的规范创建
7. 构建完成后运行 `npx next build` 验证编译通过
