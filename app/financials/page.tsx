'use client'
import dynamic from 'next/dynamic'
import { useState } from 'react'
import {
  incomeStatementData,
  balanceSheetData,
  cashFlowData,
} from '@/data/berkshire'

const CashFlowBarChart = dynamic(() => import('@/components/charts/CashFlowBarChart'), { ssr: false })
const IncomeRevenueChart = dynamic(() => import('@/components/charts/IncomeRevenueChart'), { ssr: false })
const IncomeCostChart = dynamic(() => import('@/components/charts/IncomeCostChart'), { ssr: false })
const BalanceSheetPieCharts = dynamic(() => import('@/components/charts/BalanceSheetPieCharts'), { ssr: false })

const TABS = ['利润表', '资产负债表', '现金流量表'] as const
type Tab = typeof TABS[number]

function fmt(v: number | null | undefined, unit = 'M') {
  if (v == null) return '—'
  if (unit === 'B') return `$${(v / 1000).toFixed(2)}B`
  return `$${v.toLocaleString()}M`
}

const stripe = (i: number) => i % 2 === 1 ? 'bg-blue-50' : 'bg-white'

function IncomeTable() {
  const { years, rows } = incomeStatementData
  return (
    <div>
      <div className="grid grid-cols-2 gap-6 mb-8">
        <div>
          <h3 className="font-semibold text-berk-navy mb-4">收入结构占比（2025年）</h3>
          <IncomeRevenueChart />
        </div>
        <div>
          <h3 className="font-semibold text-berk-navy mb-4">成本与费用结构占比（2025年）</h3>
          <IncomeCostChart />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-berk-border">
              <th className="text-left py-3 pr-6 font-semibold text-berk-navy w-1/2">项目</th>
              {years.map(y => (
                <th key={y} className="text-right py-3 px-4 font-semibold text-berk-navy">{y}年</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={i}
                className={`border-b border-berk-border/50 ${stripe(i)} ${row.bold ? 'font-semibold' : ''} ${row.indent ? 'text-slate-500' : 'text-slate-600'}`}
              >
                <td className={`py-2.5 pr-6 ${row.indent ? 'pl-6' : ''}`}>{row.label}</td>
                {row.values.map((v, j) => (
                  <td key={j} className={`py-2.5 px-4 text-right tabular-nums ${v < 0 ? 'text-red-600' : ''}`}>
                    {v === 0 ? '—' : row.group === 'eps' ? `$${v.toLocaleString()}` : fmt(v)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-berk-muted mt-3">单位：百万美元（M）。数据来源：伯克希尔哈撒韦2025年报（10-K）。</p>
      </div>
    </div>
  )
}

function BalanceSheetTable() {
  const { years, totalAssets, assets, liabilities, equity } = balanceSheetData
  const pct = (v: number, taIdx: number) => v > 0 ? (v / totalAssets[taIdx] * 100).toFixed(1) + '%' : '—'
  const sections = [
    { title: '资产', rows: assets },
    { title: '负债', rows: liabilities },
    { title: '股东权益', rows: equity },
  ]
  return (
    <div>
      <div className="mb-8">
        <h3 className="font-semibold text-berk-navy mb-1">资产分布对比</h3>
        <p className="text-xs text-berk-muted mb-4">2025年 vs 2024年资产结构对比（单位：十亿美元）</p>
        <BalanceSheetPieCharts />
      </div>
      <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-berk-border">
            <th className="text-left py-3 pr-6 font-semibold text-berk-navy">项目</th>
            {years.map(y => (
              <>
                <th key={y} className="text-right py-3 px-4 font-semibold text-berk-navy">{y}年</th>
                <th key={y + '%'} className="text-right py-3 px-2 font-semibold text-berk-muted whitespace-nowrap">占总资产%</th>
              </>
            ))}
          </tr>
        </thead>
        <tbody>
          {sections.map(sec => (
            <>
              <tr key={sec.title} className="bg-berk-navy/5">
                <td colSpan={years.length * 2 + 1} className="py-2 px-3 font-bold text-berk-navy text-xs uppercase tracking-wide">
                  {sec.title}
                </td>
              </tr>
              {sec.rows.map((row, i) => (
                <tr
                  key={i}
                  className={`border-b border-berk-border/50 ${stripe(i)} ${row.bold ? 'font-semibold' : ''} ${'indent' in row && row.indent ? 'text-slate-500' : 'text-slate-600'}`}
                >
                  <td className={`py-2.5 pr-6 ${'indent' in row && row.indent ? 'pl-6' : ''}`}>{row.label}</td>
                  {row.values.map((v, j) => (
                    <>
                      <td key={j} className={`py-2.5 px-4 text-right tabular-nums ${v < 0 ? 'text-red-600' : ''}`}>{fmt(v)}</td>
                      <td key={j + 'p'} className="py-2.5 px-2 text-right tabular-nums text-slate-600">{pct(v, j)}</td>
                    </>
                  ))}
                </tr>
              ))}
            </>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-berk-muted mt-3">单位：百万美元（M）。数据来源：伯克希尔哈撒韦2025年报（10-K）。</p>
      </div>
    </div>
  )
}

function CashFlowSection({ title, rows, years }: { title: string; rows: any[]; years: string[] }) {
  return (
    <>
      <tr className="bg-berk-navy/5">
        <td colSpan={years.length + 1} className="py-2 px-3 font-bold text-berk-navy text-xs uppercase tracking-wide">
          {title}
        </td>
      </tr>
      {rows.map((row, i) => {
        const isBold = 'bold' in row && row.bold
        const isIndent = 'indent' in row && row.indent
        const isHeader = 'header' in row && row.header
        if (isHeader) {
          return (
            <tr key={i} className="border-b border-berk-border/50 bg-white">
              <td colSpan={years.length + 1} className="py-2 pr-6 text-slate-500 text-xs italic">{row.label}</td>
            </tr>
          )
        }
        return (
          <tr key={i} className={`border-b border-berk-border/50 ${stripe(i)} ${isBold ? 'font-semibold' : ''} ${isIndent ? 'text-slate-500' : 'text-slate-600'}`}>
            <td className={`py-2.5 pr-6 ${isIndent ? 'pl-6' : ''}`}>{row.label}</td>
            {row.values.map((v: number | null, j: number) => (
              <td key={j} className={`py-2.5 px-4 text-right tabular-nums ${v != null && v < 0 ? 'text-red-600' : ''}`}>
                {v == null ? '' : fmt(v)}
              </td>
            ))}
          </tr>
        )
      })}
    </>
  )
}

function CashFlowTable() {
  const { years, operating, investing, financing, supplement, cashBreakdown } = cashFlowData
  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-semibold text-berk-navy mb-3">现金流结构图</h3>
        <div className="h-72 bg-white rounded-lg border border-berk-border p-2">
          <CashFlowBarChart />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-berk-border">
              <th className="text-left py-3 pr-6 font-semibold text-berk-navy w-1/2">项目</th>
              {years.map(y => (
                <th key={y} className="text-right py-3 px-4 font-semibold text-berk-navy">{y}年</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <CashFlowSection title="经营活动" rows={operating} years={years} />
            <CashFlowSection title="投资活动" rows={investing} years={years} />
            <CashFlowSection title="筹资活动" rows={financing} years={years} />
            <CashFlowSection title="汇总" rows={supplement} years={years} />
            <CashFlowSection title="期末现金明细" rows={cashBreakdown} years={years} />
          </tbody>
        </table>
        <p className="text-xs text-berk-muted mt-3">单位：百万美元（M）。数据来源：伯克希尔哈撒韦2025年报（10-K K-70~K-71）。</p>
      </div>
    </div>
  )
}

export default function FinancialsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('利润表')

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-berk-navy">财务数据</h1>
        <p className="text-slate-600 text-sm mt-1">所有数据来源于伯克希尔哈撒韦2025年报（10-K），截至2025年12月31日。</p>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 bg-berk-light rounded-xl p-1 w-fit border border-berk-border">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'bg-white text-berk-navy shadow-sm border border-berk-border'
                : 'text-slate-600 hover:text-berk-navy'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="bg-white rounded-xl border border-berk-border p-6">
        {activeTab === '利润表' && <IncomeTable />}
        {activeTab === '资产负债表' && <BalanceSheetTable />}
        {activeTab === '现金流量表' && <CashFlowTable />}
      </div>
    </div>
  )
}
