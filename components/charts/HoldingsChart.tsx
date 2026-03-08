'use client'
import ReactECharts from 'echarts-for-react'
import { topHoldings } from '@/data/berkshire'

export default function HoldingsChart() {
  const sorted = [...topHoldings].sort((a, b) => a.value - b.value)
  const sourceMap = Object.fromEntries(topHoldings.filter((d: any) => d.source).map((d: any) => [d.name, d.source]))
  const totalPortfolio = topHoldings.reduce((s, d) => s + d.value, 0)
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any[]) => {
        const d = params[0]
        const pct = ((d.value / totalPortfolio) * 100).toFixed(1)
        const src = sourceMap[d.name]
        return `${d.name}${src ? ' <span style="color:#c9973a;font-size:10px">[13F]</span>' : ''}<br/>市值：<b>$${d.value}B</b><br/>占组合：<b>${pct}%</b>`
      },
      backgroundColor: '#0f1a2e',
      borderColor: '#1a3a5c',
      textStyle: { color: '#fff', fontSize: 12 },
    },
    grid: { left: 110, right: 90, top: 10, bottom: 25 },
    xAxis: {
      type: 'value',
      axisLabel: { color: '#8a97a8', fontSize: 10, formatter: (v: number) => `$${v}B` },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    yAxis: {
      type: 'category',
      data: sorted.map(d => d.name),
      axisLabel: { color: '#1a2535', fontSize: 11 },
      axisLine: { show: false },
      axisTick: { show: false },
    },
    series: [{
      type: 'bar',
      data: sorted.map((d, i) => ({
        value: d.value,
        itemStyle: {
          color: d.name === 'Apple' || d.name === 'American Express' ? '#c9973a' : `rgba(26,58,92,${0.4 + i * 0.07})`,
          borderRadius: [0, 4, 4, 0],
        },
      })),
      barMaxWidth: 20,
      label: {
        show: true,
        position: 'right',
        formatter: (p: any) => {
          const pct = ((p.value / totalPortfolio) * 100).toFixed(1)
          const src = sourceMap[p.name]
          return src ? `$${p.value}B  ${pct}% {src|来源:13F}` : `$${p.value}B  ${pct}%`
        },
        fontSize: 10,
        color: '#8a97a8',
        rich: {
          src: { fontSize: 10, color: '#c9973a', padding: [0, 0, 0, 4] },
        },
      },
    }],
  }
  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
