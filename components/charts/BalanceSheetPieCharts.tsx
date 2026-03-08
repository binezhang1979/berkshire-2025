'use client'
import ReactECharts from 'echarts-for-react'
import { balanceSheetData } from '@/data/berkshire'

const COLORS = {
  '现金及国债':     '#c9973a',
  '股票证券投资':   '#1a3a5c',
  '不动产厂房设备': '#2e8b57',
  '商誉及无形资产': '#2563eb',
  '固定收益证券':   '#8a97a8',
  '其他资产':       '#64748b',
} as const

function computePieData(yearIdx: number) {
  const bs = balanceSheetData
  const totalAssets = bs.totalAssets[yearIdx]
  const findVal = (label: string, section: typeof bs.assets) =>
    section.find(r => r.label === label)?.values[yearIdx] ?? 0

  const a = bs.assets
  const cash = findVal('现金及等价物', a) + findVal('短期美国国债投资', a)
  // Second "现金及等价物" is in 铁路、公用事业与能源 section — find it after that header
  const railIdx = a.findIndex(r => r.label === '铁路、公用事业与能源')
  const railCash = railIdx >= 0
    ? (a.slice(railIdx + 1).find(r => r.label === '现金及等价物')?.values[yearIdx] ?? 0)
    : 0
  const cashTotal = cash + railCash

  const equity = findVal('股票证券投资', a)

  const ppe1 = findVal('不动产厂房设备', a)
  const railPpe = railIdx >= 0
    ? (a.slice(railIdx + 1).find(r => r.label === '不动产厂房设备')?.values[yearIdx] ?? 0)
    : 0
  const ppeTotal = ppe1 + railPpe

  const goodwill1 = findVal('商誉', a)
  const intangible = findVal('其他无形资产', a)
  const railGoodwill = railIdx >= 0
    ? (a.slice(railIdx + 1).find(r => r.label === '商誉')?.values[yearIdx] ?? 0)
    : 0
  const goodwillTotal = goodwill1 + intangible + railGoodwill

  const fixedIncome = findVal('固定收益证券投资', a)

  const other = totalAssets - cashTotal - equity - ppeTotal - goodwillTotal - fixedIncome

  return [
    { name: '现金及国债',     value: Math.round(cashTotal / 1000 * 10) / 10 },
    { name: '股票证券投资',   value: Math.round(equity / 1000 * 10) / 10 },
    { name: '不动产厂房设备', value: Math.round(ppeTotal / 1000 * 10) / 10 },
    { name: '商誉及无形资产', value: Math.round(goodwillTotal / 1000 * 10) / 10 },
    { name: '固定收益证券',   value: Math.round(fixedIncome / 1000 * 10) / 10 },
    { name: '其他资产',       value: Math.round(other / 1000 * 10) / 10 },
  ]
}

function buildOption(data: ReturnType<typeof computePieData>, year: string) {
  const total = data.reduce((s, d) => s + d.value, 0)
  return {
    tooltip: {
      trigger: 'item',
      formatter: (p: any) => `${p.name}<br/>$${p.value}B<br/>${p.percent}%`,
      backgroundColor: '#0f1a2e',
      borderColor: '#1a3a5c',
      textStyle: { color: '#fff', fontSize: 12 },
    },
    legend: {
      orient: 'vertical' as const,
      right: 0,
      top: 'middle',
      textStyle: { color: '#1a2535', fontSize: 11 },
      icon: 'roundRect',
      itemWidth: 10,
      itemHeight: 10,
      formatter: (name: string) => {
        const item = data.find(d => d.name === name)
        const pct = item ? ((item.value / total) * 100).toFixed(1) : '0'
        return `${name}  $${item?.value}B  ${pct}%`
      },
    },
    graphic: [{
      type: 'text',
      left: '26%',
      top: 8,
      style: {
        text: `${year}年`,
        fontSize: 13,
        fontWeight: 'bold',
        fill: '#0f1a2e',
        textAlign: 'center',
      },
    }],
    series: [{
      type: 'pie',
      radius: ['45%', '70%'],
      center: ['28%', '52%'],
      data: data.map(d => ({
        name: d.name,
        value: d.value,
        itemStyle: { color: COLORS[d.name as keyof typeof COLORS] },
      })),
      label: { show: false },
      emphasis: {
        itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.1)' },
      },
    }],
  }
}

export default function BalanceSheetPieCharts() {
  const data2025 = computePieData(0)
  const data2024 = computePieData(1)
  const total2025 = data2025.reduce((s, d) => s + d.value, 0).toFixed(1)
  const total2024 = data2024.reduce((s, d) => s + d.value, 0).toFixed(1)

  return (
    <div className="grid grid-cols-2 gap-6">
      <div>
        <div className="h-56">
          <ReactECharts option={buildOption(data2025, '2025')} style={{ height: '100%', width: '100%' }} />
        </div>
        <div className="text-center -mt-2">
          <span className="text-lg font-bold text-berk-navy">${total2025}B</span>
          <span className="text-xs text-berk-muted ml-1.5">总资产</span>
        </div>
      </div>
      <div>
        <div className="h-56">
          <ReactECharts option={buildOption(data2024, '2024')} style={{ height: '100%', width: '100%' }} />
        </div>
        <div className="text-center -mt-2">
          <span className="text-lg font-bold text-berk-navy">${total2024}B</span>
          <span className="text-xs text-berk-muted ml-1.5">总资产</span>
        </div>
      </div>
    </div>
  )
}
