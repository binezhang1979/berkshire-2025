'use client'
import ReactECharts from 'echarts-for-react'
import { assetAllocation } from '@/data/berkshire'

export default function AssetPieChart() {
  const total = assetAllocation.reduce((s, d) => s + d.value, 0)
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: (p: any) => `${p.name}<br/>$${p.value}B<br/>${p.percent}%`,
      backgroundColor: '#0f1a2e',
      borderColor: '#1a3a5c',
      textStyle: { color: '#fff', fontSize: 12 },
    },
    legend: {
      orient: 'vertical',
      right: 0,
      top: 'middle',
      textStyle: { color: '#1a2535', fontSize: 11 },
      icon: 'roundRect',
      itemWidth: 10, itemHeight: 10,
      formatter: (name: string) => {
        const item = assetAllocation.find(d => d.name === name)
        const pct = item ? ((item.value / total) * 100).toFixed(1) : '0'
        return `${name}  $${item?.value}B  ${pct}%`
      },
    },
    series: [{
      type: 'pie',
      radius: ['50%', '75%'],
      center: ['35%', '48%'],
      data: assetAllocation.map(d => ({ name: d.name, value: d.value, itemStyle: { color: d.color } })),
      label: { show: false },
      emphasis: {
        itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.1)' },
      },
    }],
  }
  return (
    <div style={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1 }}>
        <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
      </div>
      <div style={{ textAlign: 'center', paddingBottom: 4 }}>
        <span style={{ fontSize: 18, fontWeight: 'bold', color: '#0f1a2e' }}>${total}B</span>
        <span style={{ fontSize: 11, color: '#8a97a8', marginLeft: 6 }}>总资产</span>
      </div>
    </div>
  )
}
