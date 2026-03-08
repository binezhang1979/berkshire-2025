# 伯克希尔·哈撒韦 2025年报可视化

## 启动方式

确保已安装 Node.js 18+，然后执行：

```bash
cd D:\Claude\berkshire-2025
npm install
npm run dev
```

浏览器打开 http://localhost:3000

## 项目结构

```
berkshire-2025/
├── app/
│   ├── page.tsx              # 概览仪表盘（主页）
│   ├── shareholder/          # 股东信解读
│   ├── financials/           # 财务数据
│   ├── assets/               # 资产分布
│   ├── subsidiaries/         # 子公司经营
│   ├── risks/                # 风险提示
│   └── comparison/           # 历年对比
├── components/
│   ├── Sidebar.tsx           # 左侧导航
│   ├── MetricCard.tsx        # 指标卡片
│   └── charts/               # ECharts 图表组件
└── data/
    └── berkshire.ts          # 所有数据
```
