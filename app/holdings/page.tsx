'use client'
import dynamic from 'next/dynamic'
import {
  holdingsDetail,
  japanHoldings,
  portfolioActivity,
  holdings13FComparison,
} from '@/data/berkshire'

const PortfolioActivityChart = dynamic(() => import('@/components/charts/PortfolioActivityChart'), { ssr: false })

const TOTAL_PORTFOLIO = 297778 // 股票组合总市值（百万美元），来源：Note 4
const stripe = (i: number) => i % 2 === 1 ? 'bg-blue-50' : 'bg-white'
const pctOf = (v: number) => ((v / TOTAL_PORTFOLIO) * 100).toFixed(1) + '%'

function fmt(v: number | null | undefined) {
  if (v == null) return '—'
  return `$${v.toLocaleString()}M`
}

export default function HoldingsPage() {
  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-berk-navy">股票持仓</h1>
        <p className="text-slate-600 text-sm mt-1">持仓明细来源于2025年报（股东信），13F 变动来源于 SEC EDGAR。</p>
      </div>

      <div className="bg-white rounded-xl border border-berk-border p-6 space-y-10">
        <div>
          <h3 className="font-semibold text-berk-navy mb-4">美股主要持仓（2025年末）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-berk-border">
                  <th className="text-left py-2.5 pr-4 font-semibold text-berk-navy">公司</th>
                  <th className="text-left py-2.5 px-3 font-semibold text-berk-navy">代码</th>
                  <th className="text-right py-2.5 px-3 font-semibold text-berk-navy">持股比例</th>
                  <th className="text-right py-2.5 px-3 font-semibold text-berk-navy">成本</th>
                  <th className="text-right py-2.5 px-3 font-semibold text-berk-navy">市值</th>
                  <th className="text-right py-2.5 px-3 font-semibold text-berk-navy">持仓占比</th>
                  <th className="text-right py-2.5 px-3 font-semibold text-berk-navy">股息</th>
                </tr>
              </thead>
              <tbody>
                {holdingsDetail.map((h: any, i: number) => (
                  <tr key={i} className={`border-b border-berk-border/50 ${stripe(i)} text-slate-600`}>
                    <td className="py-2.5 pr-4 font-medium text-berk-navy">
                      {h.name}
                      {h.source && <span className="ml-1.5 text-xs text-berk-accent font-normal">来源:{h.source}</span>}
                    </td>
                    <td className="py-2.5 px-3 text-berk-muted font-mono text-xs">{h.ticker}</td>
                    <td className="py-2.5 px-3 text-right">{h.pctOwned === '—' ? '—' : `${h.pctOwned}%`}</td>
                    <td className="py-2.5 px-3 text-right tabular-nums">{h.cost ? fmt(h.cost) : '—'}</td>
                    <td className="py-2.5 px-3 text-right tabular-nums font-medium">{fmt(h.market)}</td>
                    <td className="py-2.5 px-3 text-right tabular-nums">{pctOf(h.market)}</td>
                    <td className="py-2.5 px-3 text-right tabular-nums text-emerald-700">{h.dividend ? fmt(h.dividend) : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-berk-navy mb-4">日本五大商社持仓（2025年末）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-berk-border">
                  <th className="text-left py-2.5 pr-4 font-semibold text-berk-navy">公司</th>
                  <th className="text-right py-2.5 px-3 font-semibold text-berk-navy">持股比例</th>
                  <th className="text-right py-2.5 px-3 font-semibold text-berk-navy">成本</th>
                  <th className="text-right py-2.5 px-3 font-semibold text-berk-navy">市值</th>
                  <th className="text-right py-2.5 px-3 font-semibold text-berk-navy">持仓占比</th>
                  <th className="text-right py-2.5 px-3 font-semibold text-berk-navy">股息</th>
                </tr>
              </thead>
              <tbody>
                {japanHoldings.map((h, i) => (
                  <tr key={i} className={`border-b border-berk-border/50 ${stripe(i)} text-slate-600`}>
                    <td className="py-2.5 pr-4 font-medium text-berk-navy">{h.name}</td>
                    <td className="py-2.5 px-3 text-right">{h.pctOwned}%</td>
                    <td className="py-2.5 px-3 text-right tabular-nums">{fmt(h.cost)}</td>
                    <td className="py-2.5 px-3 text-right tabular-nums font-medium">{fmt(h.market)}</td>
                    <td className="py-2.5 px-3 text-right tabular-nums">{pctOf(h.market)}</td>
                    <td className="py-2.5 px-3 text-right tabular-nums text-emerald-700">{fmt(h.dividend)}</td>
                  </tr>
                ))}
                <tr className="border-b border-berk-border font-semibold text-berk-navy">
                  <td className="py-2.5 pr-4">合计</td>
                  <td className="py-2.5 px-3 text-right"></td>
                  <td className="py-2.5 px-3 text-right tabular-nums">{fmt(15382)}</td>
                  <td className="py-2.5 px-3 text-right tabular-nums">{fmt(35368)}</td>
                  <td className="py-2.5 px-3 text-right tabular-nums">{pctOf(35368)}</td>
                  <td className="py-2.5 px-3 text-right tabular-nums text-emerald-700">{fmt(862)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-berk-navy mb-3">股票买卖活动（近三年）</h3>
          <div className="h-64 bg-white rounded-lg border border-berk-border p-2">
            <PortfolioActivityChart />
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-berk-border">
                  <th className="text-left py-2.5 font-semibold text-berk-navy">年份</th>
                  <th className="text-right py-2.5 px-4 font-semibold text-berk-navy">购入</th>
                  <th className="text-right py-2.5 px-4 font-semibold text-berk-navy">出售</th>
                  <th className="text-right py-2.5 px-4 font-semibold text-berk-navy">净卖出</th>
                </tr>
              </thead>
              <tbody>
                {portfolioActivity.map((row, i) => {
                  const net = row.sales - row.purchases
                  return (
                    <tr key={i} className={`border-b border-berk-border/50 ${stripe(i)} text-slate-600`}>
                      <td className="py-2.5 font-medium">{row.year}年</td>
                      <td className="py-2.5 px-4 text-right tabular-nums">{fmt(row.purchases)}</td>
                      <td className="py-2.5 px-4 text-right tabular-nums">{fmt(row.sales)}</td>
                      <td className={`py-2.5 px-4 text-right tabular-nums font-medium ${net > 0 ? 'text-red-600' : 'text-emerald-700'}`}>
                        {net > 0 ? '+' : ''}{fmt(net)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-xs text-berk-muted">单位：百万美元（M）。数据来源：伯克希尔哈撒韦2025年报（10-K）。</p>

        <div>
          <h3 className="font-semibold text-berk-navy mb-2">13F 持仓变动（2024年末 → 2025年末）</h3>
          <p className="text-xs text-berk-muted mb-4">数据来源：SEC EDGAR 13F-HR 原始文件。同一公司多条 manager 记录已合并。</p>
          {(['sell', 'exit', 'buy', 'new', 'hold'] as const).map(action => {
            const items = holdings13FComparison.filter(h => h.action === action)
              .sort((a, b) => action !== 'exit' ? b.value - a.value : 0)
            if (items.length === 0) return null
            const label = { sell: '减持', exit: '清仓退出', buy: '增持', new: '新建仓', hold: '不变' }[action]
            const color = { sell: 'text-red-600', exit: 'text-red-700', buy: 'text-emerald-700', new: 'text-blue-700', hold: 'text-slate-500' }[action]
            const showValue = action !== 'exit'
            return (
              <div key={action} className="mb-6">
                <h4 className={`text-sm font-semibold mb-2 ${color}`}>{label}（{items.length}）</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-berk-border">
                        <th className="text-left py-2 pr-3 font-semibold text-berk-navy">公司</th>
                        <th className="text-left py-2 px-2 font-semibold text-berk-navy">代码</th>
                        <th className="text-right py-2 px-3 font-semibold text-berk-navy">Q4 2024 股数</th>
                        <th className="text-right py-2 px-3 font-semibold text-berk-navy">Q4 2025 股数</th>
                        <th className="text-right py-2 px-3 font-semibold text-berk-navy">变动</th>
                        {showValue && <th className="text-right py-2 px-3 font-semibold text-berk-navy">市值</th>}
                        {showValue && <th className="text-right py-2 pl-3 font-semibold text-berk-navy">持仓占比</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((h, i) => {
                        const change = h.q4_2025 - h.q4_2024
                        const pctChange = h.q4_2024 > 0 ? ((change / h.q4_2024) * 100).toFixed(1) : 'NEW'
                        const pct13F = pctOf(h.value)
                        return (
                          <tr key={i} className={`border-b border-berk-border/50 ${stripe(i)} text-slate-600`}>
                            <td className="py-2 pr-3 font-medium text-berk-navy">{h.name}</td>
                            <td className="py-2 px-2 text-berk-muted font-mono text-xs">{h.ticker}</td>
                            <td className="py-2 px-3 text-right tabular-nums">{h.q4_2024 > 0 ? h.q4_2024.toLocaleString() : '—'}</td>
                            <td className="py-2 px-3 text-right tabular-nums">{h.q4_2025 > 0 ? h.q4_2025.toLocaleString() : '—'}</td>
                            <td className={`py-2 px-3 text-right tabular-nums font-medium ${change > 0 ? 'text-emerald-700' : change < 0 ? 'text-red-600' : 'text-slate-400'}`}>
                              {change > 0 ? '+' : ''}{pctChange}{pctChange !== 'NEW' && '%'}
                            </td>
                            {showValue && <td className="py-2 px-3 text-right tabular-nums">{fmt(h.value)}</td>}
                            {showValue && <td className="py-2 pl-3 text-right tabular-nums">{pct13F}</td>}
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )
          })}
        </div>

        <p className="text-xs text-berk-muted">单位：百万美元（M）。数据来源：伯克希尔哈撒韦2025年报（10-K）+ SEC EDGAR 13F。</p>
      </div>
    </div>
  )
}
