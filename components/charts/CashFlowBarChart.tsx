'use client'
import ReactECharts from 'echarts-for-react'
import { cashFlowData } from '@/data/berkshire'

export default function CashFlowBarChart() {
  const { years, operating, investing, financing } = cashFlowData
  const summary = [
    { label: '经营活动现金流', values: operating.find(r => r.bold)!.values },
    { label: '投资活动现金流', values: investing.find(r => r.bold)!.values },
    { label: '筹资活动现金流', values: financing.find(r => r.bold)!.values },
  ]
  const colors = ['#2e8b57', '#1a3a5c', '#c9973a']

  const series = summary.map((row, i) => ({
    name: row.label,
    type: 'bar',
    data: row.values,
    itemStyle: {
      color: colors[i],
      borderRadius: [3, 3, 0, 0],
    },
    barMaxWidth: 36,
    label: {
      show: true,
      position: 'outside',
      formatter: (p: any) => `$${(p.value / 1000).toFixed(1)}B`,
      fontSize: 12,
      fontWeight: 500,
      color: colors[i],
    },
  }))

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any[]) => {
        const year = params[0].axisValue
        let html = `<b>${year}年</b><br/>`
        params.forEach(p => {
          html += `${p.marker}${p.seriesName}：<b>$${(p.value / 1000).toFixed(2)}B</b><br/>`
        })
        return html
      },
      backgroundColor: '#0f1a2e',
      borderColor: '#1a3a5c',
      textStyle: { color: '#fff', fontSize: 11 },
    },
    legend: {
      data: summary.map(r => r.label),
      orient: 'vertical',
      right: 0,
      top: 'middle',
      icon: 'roundRect',
      itemWidth: 10, itemHeight: 10,
      itemGap: 14,
      textStyle: { fontSize: 12, color: '#1a2535' },
      formatter: (name: string) => name,
    },
    grid: { left: 55, right: 160, top: 40, bottom: 30 },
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
