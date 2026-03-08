'use client'
import ReactECharts from 'echarts-for-react'
import { incomeStatementData } from '@/data/berkshire'

const COST_LABELS = [
  '保险赔款及理赔费用',
  '寿险、年金及健康险给付',
  '保险承保费用',
  '销售与服务成本',
  '租赁成本',
  '销售、一般及行政费用',
  '利息费用（保险及其他）',
  '货运铁路运输费用',
  '公用事业与能源销售成本及其他费用',
  '其他费用',
  '利息费用（铁路、公用事业与能源）',
]

const COLORS = [
  '#1a3a5c',
  '#2563eb',
  '#3b82f6',
  '#c9973a',
  '#e8b84b',
  '#f59e0b',
  '#8a97a8',
  '#2e8b57',
  '#059669',
  '#64748b',
  '#94a3b8',
]

export default function IncomeCostChart() {
  const { rows } = incomeStatementData
  const costRows = rows.filter(r => COST_LABELS.includes(r.label))
  const total = costRows.reduce((s, r) => s + r.values[0], 0)

  const data = costRows.map((r, i) => ({
    name: r.label,
    value: r.values[0],
    pct: ((r.values[0] / total) * 100).toFixed(1),
    color: COLORS[i],
  }))

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: (p: any) => `${p.name}<br/><b>$${(p.value / 1000).toFixed(1)}B</b>（${((p.value / total) * 100).toFixed(1)}%）`,
      backgroundColor: '#0f1a2e',
      borderColor: '#1a3a5c',
      textStyle: { color: '#fff', fontSize: 11 },
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '75%'],
        center: ['50%', '50%'],
        label: { show: false },
        labelLine: { show: false },
        data: data.map(d => ({
          name: d.name,
          value: d.value,
          itemStyle: { color: d.color },
        })),
      },
    ],
  }

  return (
    <div className="flex items-center gap-5">
      <div className="flex-shrink-0">
        <div style={{ width: 260, height: 260 }}>
          <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
        </div>
        <p className="mt-2 text-sm font-bold text-berk-navy text-center">总成本与费用：${total.toLocaleString()}M</p>
      </div>
      <ul className="flex-1 space-y-2 text-xs">
        {data.map((d, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: d.color }} />
            <span className="text-slate-600 leading-tight">{d.name}</span>
            <span className="tabular-nums font-medium text-berk-navy ml-1">{d.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
