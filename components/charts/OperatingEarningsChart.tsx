'use client'
import ReactECharts from 'echarts-for-react'
import { operatingEarnings } from '@/data/berkshire'

export default function OperatingEarningsChart() {
  const option = {
    tooltip: {
      trigger: 'axis',
      formatter: (params: any[]) => {
        const d = params[0]
        return `${d.name}年<br/>营业利润：<b>$${d.value}B</b>`
      },
      backgroundColor: '#0f1a2e',
      borderColor: '#1a3a5c',
      textStyle: { color: '#fff', fontSize: 12 },
    },
    grid: { left: 40, right: 20, top: 20, bottom: 30 },
    xAxis: {
      type: 'category',
      data: operatingEarnings.map(d => d.year),
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#8a97a8', fontSize: 11 },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#8a97a8', fontSize: 11, formatter: (v: number) => `$${v}B` },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    series: [{
      type: 'bar',
      data: operatingEarnings.map((d, i) => ({
        value: d.value,
        itemStyle: {
          color: i === operatingEarnings.length - 1 ? '#c9973a' : '#1a3a5c',
          borderRadius: [4, 4, 0, 0],
        },
      })),
      barMaxWidth: 40,
      label: {
        show: true,
        position: 'top',
        formatter: (p: any) => `$${p.value}B`,
        fontSize: 10,
        color: '#8a97a8',
      },
    }],
  }
  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
