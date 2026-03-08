'use client'
import ReactECharts from 'echarts-for-react'
import { portfolioActivity } from '@/data/berkshire'

export default function PortfolioActivityChart() {
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any[]) => {
        const year = params[0].axisValue
        let html = `<b>${year}年</b><br/>`
        params.forEach(p => {
          html += `${p.marker}${p.seriesName}：<b>$${(p.value / 1000).toFixed(1)}B</b><br/>`
        })
        const buy = portfolioActivity.find(d => d.year === year)
        if (buy) {
          const net = buy.sales - buy.purchases
          html += `净卖出：<b>$${(net / 1000).toFixed(1)}B</b>`
        }
        return html
      },
      backgroundColor: '#0f1a2e',
      borderColor: '#1a3a5c',
      textStyle: { color: '#fff', fontSize: 11 },
    },
    legend: {
      data: ['购入', '出售'],
      bottom: 0,
      textStyle: { fontSize: 11, color: '#475569' },
      itemWidth: 10, itemHeight: 10,
    },
    grid: { left: 55, right: 20, top: 20, bottom: 40 },
    xAxis: {
      type: 'category',
      data: portfolioActivity.map(d => d.year),
      axisLabel: { color: '#475569', fontSize: 12 },
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#8a97a8', fontSize: 11, formatter: (v: number) => `$${(v / 1000).toFixed(0)}B` },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    series: [
      {
        name: '购入',
        type: 'bar',
        data: portfolioActivity.map(d => d.purchases),
        itemStyle: { color: '#1a3a5c', borderRadius: [3, 3, 0, 0] },
        barMaxWidth: 40,
        label: { show: true, position: 'top', formatter: (p: any) => `$${(p.value / 1000).toFixed(1)}B`, fontSize: 10, color: '#475569' },
      },
      {
        name: '出售',
        type: 'bar',
        data: portfolioActivity.map(d => d.sales),
        itemStyle: { color: '#c9973a', borderRadius: [3, 3, 0, 0] },
        barMaxWidth: 40,
        label: { show: true, position: 'top', formatter: (p: any) => `$${(p.value / 1000).toFixed(1)}B`, fontSize: 10, color: '#475569' },
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
