'use client'
import dynamic from 'next/dynamic'
import MetricCard from '@/components/MetricCard'
import { keyMetrics, shareholderLetterHighlights, riskFactors } from '@/data/berkshire'
import { Quote, AlertCircle } from 'lucide-react'
import clsx from 'clsx'

// ECharts 需客户端渲染
const OperatingEarningsChart = dynamic(() => import('@/components/charts/OperatingEarningsChart'), { ssr: false })
const CashEquityChart         = dynamic(() => import('@/components/charts/CashEquityChart'),         { ssr: false })
const HoldingsChart           = dynamic(() => import('@/components/charts/HoldingsChart'),           { ssr: false })
const AssetPieChart           = dynamic(() => import('@/components/charts/AssetPieChart'),           { ssr: false })

const riskColor: Record<string, string> = {
  high:   'bg-red-50 text-red-600 border-red-200',
  medium: 'bg-amber-50 text-amber-600 border-amber-200',
  low:    'bg-green-50 text-green-600 border-green-200',
}
const riskLabel: Record<string, string> = { high: '高', medium: '中', low: '低' }

export default function DashboardPage() {
  return (
    <div className="p-8 space-y-8">

      {/* ── 页眉 ── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-berk-navy">伯克希尔·哈撒韦 · 2025年报解读</h1>
          <p className="text-berk-muted text-sm mt-1">
            财年 FY2025（截至 2025年12月31日）· 数据来源：SEC 10-K · Gregory E. Abel 首封致股东信
          </p>
        </div>
        <div className="text-right">
          <span className="inline-flex items-center gap-1.5 bg-berk-navy text-white text-xs font-medium px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-berk-gold rounded-full animate-pulse" />
            NYSE: BRK.A / BRK.B
          </span>
        </div>
      </div>

      {/* ── 6 大核心指标 ── */}
      <section>
        <h2 className="text-sm font-semibold text-berk-muted uppercase tracking-wide mb-3">核心指标</h2>
        <div className="grid grid-cols-3 xl:grid-cols-6 gap-4">
          {keyMetrics.map(m => <MetricCard key={m.label} {...m} />)}
        </div>
      </section>

      {/* ── 图表行 1：营业利润 + 现金 vs 股票 ── */}
      <section className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-berk-border p-5">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-semibold text-berk-navy text-sm">营业利润（Operating Earnings）</h3>
            <span className="text-xs text-berk-muted">单位：十亿美元</span>
          </div>
          <p className="text-xs text-berk-muted mb-4">2025年$44.5B，低于2024年峰值，但仍高于2023年$37.4B</p>
          <div className="h-56">
            <OperatingEarningsChart />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-berk-border p-5">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-semibold text-berk-navy text-sm">现金 vs 股票组合（2020–2025）</h3>
            <span className="text-xs text-berk-muted">单位：十亿美元</span>
          </div>
          <p className="text-xs text-berk-muted mb-4">现金再创新高 $373.3B，股票组合回升至 $298B</p>
          <div className="h-56">
            <CashEquityChart />
          </div>
        </div>
      </section>

      {/* ── 图表行 2：资产分布 + 持仓排行 ── */}
      <section className="grid grid-cols-5 gap-6">
        <div className="col-span-2 bg-white rounded-xl border border-berk-border p-5">
          <h3 className="font-semibold text-berk-navy text-sm mb-1">资产分布概览</h3>
          <p className="text-xs text-berk-muted mb-4">总资产 $1.22 万亿，现金占比约 30%</p>
          <div className="h-52">
            <AssetPieChart />
          </div>
        </div>

        <div className="col-span-3 bg-white rounded-xl border border-berk-border p-5">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-semibold text-berk-navy text-sm">股票组合 Top 9 持仓</h3>
            <span className="text-xs text-berk-muted">Q4 2025 · 单位：十亿美元</span>
          </div>
          <p className="text-xs text-berk-muted mb-4">AXP+苹果合计超 $118B，日本五大商社持仓升至 $35.4B</p>
          <div className="h-52">
            <HoldingsChart />
          </div>
        </div>
      </section>

      {/* ── 股东信金句 ── */}
      <section>
        <h2 className="text-sm font-semibold text-berk-muted uppercase tracking-wide mb-3">股东信 · 核心观点</h2>
        <div className="grid grid-cols-2 gap-4">
          {shareholderLetterHighlights.map((h, i) => (
            <div key={i} className="bg-white rounded-xl border border-berk-border p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <Quote size={18} className="text-berk-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-berk-navy text-sm leading-relaxed font-serif italic">"{h.quote}"</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs font-medium text-berk-accent bg-amber-50 px-2 py-0.5 rounded-full">
                      {h.theme}
                    </span>
                    <span className="text-xs text-berk-muted">P.{h.page}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 风险快览 ── */}
      <section>
        <h2 className="text-sm font-semibold text-berk-muted uppercase tracking-wide mb-3">风险提示概览</h2>
        <div className="grid grid-cols-3 gap-4">
          {riskFactors.map((r, i) => (
            <div key={i} className="bg-white rounded-xl border border-berk-border p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <AlertCircle size={14} className={clsx(
                    r.level === 'high' ? 'text-red-500' :
                    r.level === 'medium' ? 'text-amber-500' : 'text-green-500'
                  )} />
                  <span className="font-semibold text-berk-navy text-sm">{r.category}</span>
                </div>
                <span className={clsx(
                  'text-xs font-medium px-2 py-0.5 rounded-full border',
                  riskColor[r.level]
                )}>
                  {riskLabel[r.level]}风险
                </span>
              </div>
              <div className="flex items-end justify-between mt-2 gap-2">
                <p className="text-slate-600 text-sm leading-relaxed">{r.desc}</p>
                <span className="text-xs text-berk-muted shrink-0">{r.page}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 底部说明 ── */}
      <footer className="border-t border-berk-border pt-4 pb-2">
        <p className="text-berk-muted text-xs text-center">
          本页面为学习用途的可视化解读，数据来源于 Berkshire Hathaway 2025 Annual Report（FY2025 10-K）及 Greg Abel 首封致股东信（2026年2月28日）。
          所有财务数据已四舍五入，不构成投资建议。
        </p>
      </footer>
    </div>
  )
}
