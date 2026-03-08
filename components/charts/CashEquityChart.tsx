'use client'
import ReactECharts from 'echarts-for-react'
import { cashVsEquity } from '@/data/berkshire'

export default function CashEquityChart() {
  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#0f1a2e',
      borderColor: '#1a3a5c',
      textStyle: { color: '#fff', fontSize: 12 },
    },
    legend: {
      data: ['现金及国债', '股票组合'],
      bottom: 0,
      textStyle: { color: '#8a97a8', fontSize: 11 },
      icon: 'circle',
      itemWidth: 8, itemHeight: 8,
    },
    grid: { left: 45, right: 20, top: 20, bottom: 40 },
    xAxis: {
      type: 'category',
      data: cashVsEquity.map(d => d.year),
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#8a97a8', fontSize: 11 },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#8a97a8', fontSize: 11, formatter: (v: number) => `$${v}B` },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    series: [
      {
        name: '现金及国债',
        type: 'line',
        data: cashVsEquity.map(d => d.cash),
        smooth: true,
        symbol: 'circle', symbolSize: 6,
        lineStyle: { color: '#c9973a', width: 2.5 },
        itemStyle: { color: '#c9973a' },
        areaStyle: { color: 'rgba(201,151,58,0.08)' },
      },
      {
        name: '股票组合',
        type: 'line',
        data: cashVsEquity.map(d => d.equity),
        smooth: true,
        symbol: 'circle', symbolSize: 6,
        lineStyle: { color: '#1a3a5c', width: 2.5 },
        itemStyle: { color: '#1a3a5c' },
        areaStyle: { color: 'rgba(26,58,92,0.06)' },
      },
    ],
  }
  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
