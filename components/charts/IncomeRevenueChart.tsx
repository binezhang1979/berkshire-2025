'use client'
import ReactECharts from 'echarts-for-react'
import { incomeStatementData } from '@/data/berkshire'

const REVENUE_LABELS = [
  '保险保费收入',
  '销售与服务收入',
  '租赁收入',
  '利息股息及投资收入',
  '铁路运输收入',
  '公用事业与能源收入',
  '其他服务及收入',
]

const COLORS = [
  '#1a3a5c',
  '#c9973a',
  '#2563eb',
  '#2e8b57',
  '#7c3aed',
  '#db7777',
  '#8a97a8',
]

export default function IncomeRevenueChart() {
  const { rows } = incomeStatementData
  const revenueRows = rows.filter(r => REVENUE_LABELS.includes(r.label))
  const total = revenueRows.reduce((s, r) => s + r.values[0], 0)

  const data = revenueRows.map((r, i) => ({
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
        <p className="mt-2 text-sm font-bold text-berk-navy text-center">总营业收入：${total.toLocaleString()}M</p>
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
