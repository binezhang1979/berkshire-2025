'use client'
import ReactECharts from 'echarts-for-react'
import { segmentEarningsData } from '@/data/berkshire'

export default function SegmentEarningsChart() {
  const years = segmentEarningsData.years
  const allItems = segmentEarningsData.groups.flatMap(g => g.items)

  const colors = [
    '#c9973a', '#e8b84b', '#1a3a5c', '#2563eb',
    '#2e8b57', '#059669', '#16a34a',
    '#8a97a8', '#64748b', '#94a3b8', '#475569',
  ]

  const series = allItems.map((item, i) => ({
    name: item.name,
    type: 'bar',
    stack: 'total',
    data: item.values,
    itemStyle: { color: colors[i % colors.length] },
    label: { show: false },
  }))

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any[]) => {
        const year = params[0].axisValue
        let html = `<b>${year}年</b><br/>`
        let total = 0
        params.forEach(p => {
          if (p.value) {
            html += `${p.marker}${p.seriesName}：<b>$${(p.value / 1000).toFixed(1)}B</b><br/>`
            total += p.value
          }
        })
        html += `<hr style="margin:4px 0;border-color:#e2e8f0"/>合计：<b>$${(total / 1000).toFixed(1)}B</b>`
        return html
      },
      backgroundColor: '#0f1a2e',
      borderColor: '#1a3a5c',
      textStyle: { color: '#fff', fontSize: 11 },
      extraCssText: 'max-width:320px',
    },
    legend: {
      type: 'scroll',
      bottom: 0,
      textStyle: { fontSize: 10, color: '#475569' },
      itemWidth: 10,
      itemHeight: 10,
    },
    grid: { left: 50, right: 20, top: 20, bottom: 80 },
    xAxis: {
      type: 'category',
      data: years,
      axisLabel: { color: '#475569', fontSize: 12 },
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#8a97a8', fontSize: 11, formatter: (v: number) => `$${(v / 1000).toFixed(0)}B` },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    series,
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
