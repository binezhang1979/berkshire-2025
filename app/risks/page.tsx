'use client'
import { useState } from 'react'
import { riskDetails } from '@/data/berkshire'
import { ChevronDown, AlertTriangle, ArrowRight } from 'lucide-react'
import clsx from 'clsx'

const levelColor: Record<string, string> = {
  high: 'bg-red-50 text-red-600 border-red-200',
  medium: 'bg-amber-50 text-amber-600 border-amber-200',
  low: 'bg-green-50 text-green-600 border-green-200',
}
const levelLabel: Record<string, string> = { high: '高', medium: '中', low: '低' }
const levelIcon: Record<string, string> = {
  high: 'text-red-500',
  medium: 'text-amber-500',
  low: 'text-green-500',
}

const yoyBadge: Record<string, { label: string; color: string }> = {
  new: { label: '新增', color: 'bg-blue-100 text-blue-700' },
  changed: { label: '有变化', color: 'bg-amber-100 text-amber-700' },
  unchanged: { label: '无变化', color: 'bg-slate-100 text-slate-500' },
}

function RiskItem({ risk }: { risk: typeof riskDetails[number] }) {
  const [open, setOpen] = useState(false)
  const badge = yoyBadge[risk.yoy]

  return (
    <div className="border border-berk-border rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-slate-50 transition-colors"
      >
        <AlertTriangle size={14} className={levelIcon[risk.level]} />
        <span className="font-semibold text-berk-navy text-sm flex-1">{risk.category}</span>
        <span className={clsx('text-xs font-medium px-2 py-0.5 rounded-full', badge.color)}>
          {badge.label}
        </span>
        <span className={clsx('text-xs font-medium px-2 py-0.5 rounded-full border', levelColor[risk.level])}>
          {levelLabel[risk.level]}风险
        </span>
        <ChevronDown size={14} className={clsx('text-berk-muted transition-transform', open && 'rotate-180')} />
      </button>

      {/* 摘要行（始终可见） */}
      <div className="px-5 pb-3 -mt-1">
        <p className="text-slate-600 text-sm">{risk.desc}</p>
      </div>

      {/* 展开详情 */}
      {open && (
        <div className="px-5 pb-5 pt-2 border-t border-berk-border/50 bg-slate-50/50 space-y-3">
          <p className="text-slate-600 text-sm leading-relaxed">{risk.detail}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-berk-muted">来源：10-K {risk.page}</span>
            {risk.yoy === 'changed' && risk.yoyNote && (
              <div className="flex-1 ml-4">
                <div className="flex items-start gap-2 bg-amber-50 rounded-lg px-3 py-2">
                  <ArrowRight size={12} className="text-amber-600 mt-0.5 shrink-0" />
                  <p className="text-xs text-amber-800 leading-relaxed">
                    <span className="font-semibold">2024→2025变化：</span>{risk.yoyNote}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// 风险区域颜色：(impact + probability) 之和决定
// 8-10: 高危红, 5-7: 中危黄, 2-4: 低危绿
function cellBg(impact: number, probability: number) {
  const sum = impact + probability
  if (sum >= 8) return 'bg-red-50'
  if (sum >= 6) return 'bg-amber-50/60'
  return 'bg-green-50/60'
}

const badgeColor: Record<string, string> = {
  high: 'bg-red-100 text-red-700 border-red-200',
  medium: 'bg-amber-100 text-amber-700 border-amber-200',
  low: 'bg-green-100 text-green-700 border-green-200',
}

const probLabels = ['', '极低', '低', '中', '高', '极高']
const impactLabels = ['', '极低', '低', '中', '高', '极高']

function RiskMatrix() {
  // 按 (probability, impact) 分组
  const grid: Record<string, typeof riskDetails> = {}
  riskDetails.forEach(r => {
    const key = `${r.probability}-${r.impact}`
    if (!grid[key]) grid[key] = []
    grid[key].push(r)
  })

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[600px] flex">
        {/* 纵轴标签 */}
        <div className="flex items-center justify-center w-5 shrink-0">
          <span className="text-xs text-berk-muted -rotate-90 whitespace-nowrap">← 影响程度 →</span>
        </div>
        <div className="flex-1">
          {/* 列标题 */}
          <div className="grid grid-cols-[60px_repeat(5,1fr)] gap-px">
            <div />
            {[1, 2, 3, 4, 5].map(p => (
              <div key={p} className="text-center text-xs text-berk-muted font-medium py-1">
                {probLabels[p]}
              </div>
            ))}
          </div>
          {/* 行（从高到低：impact 5→1） */}
          {[5, 4, 3, 2, 1].map(impact => (
            <div key={impact} className="grid grid-cols-[60px_repeat(5,1fr)] gap-px">
              <div className="flex items-center justify-end pr-2 text-xs text-berk-muted font-medium">
                {impactLabels[impact]}
              </div>
              {[1, 2, 3, 4, 5].map(prob => {
                const items = grid[`${prob}-${impact}`] || []
                return (
                  <div
                    key={prob}
                    className={clsx(
                      'border border-berk-border/40 rounded p-1.5 min-h-[48px] flex flex-wrap gap-1 content-start',
                      cellBg(impact, prob),
                    )}
                  >
                    {items.map(r => (
                      <span
                        key={r.id}
                        className={clsx(
                          'text-[11px] leading-tight px-1.5 py-0.5 rounded border font-medium whitespace-nowrap',
                          badgeColor[r.level],
                        )}
                      >
                        {r.category}
                      </span>
                    ))}
                  </div>
                )
              })}
            </div>
          ))}
          {/* 横轴标签 */}
          <div className="grid grid-cols-[60px_repeat(5,1fr)] mt-1">
            <div />
            <div className="col-span-5 text-center text-xs text-berk-muted">发生概率 →</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function RisksPage() {
  const generalRisks = riskDetails.filter(r => r.group === 'general')
  const regulatedRisks = riskDetails.filter(r => r.group === 'regulated')
  const changedCount = riskDetails.filter(r => r.yoy === 'changed').length
  const highCount = riskDetails.filter(r => r.level === 'high').length

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-berk-navy">风险提示</h1>
        <p className="text-slate-600 text-sm mt-1">
          来源：2025年报 Item 1A Risk Factors（K-24~K-28），与2024年报逐项对比标注变化。
        </p>
      </div>

      {/* 统计摘要 */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-berk-border p-4 text-center">
          <p className="text-2xl font-bold text-berk-navy">{riskDetails.length}</p>
          <p className="text-xs text-berk-muted mt-1">风险因素总数</p>
        </div>
        <div className="bg-white rounded-xl border border-berk-border p-4 text-center">
          <p className="text-2xl font-bold text-red-600">{highCount}</p>
          <p className="text-xs text-berk-muted mt-1">高风险项</p>
        </div>
        <div className="bg-white rounded-xl border border-berk-border p-4 text-center">
          <p className="text-2xl font-bold text-amber-600">{changedCount}</p>
          <p className="text-xs text-berk-muted mt-1">较2024年有变化</p>
        </div>
        <div className="bg-white rounded-xl border border-berk-border p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">1</p>
          <p className="text-xs text-berk-muted mt-1">全新风险披露</p>
        </div>
      </div>

      {/* 风险矩阵 */}
      <div className="bg-white rounded-xl border border-berk-border p-5">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-semibold text-berk-navy text-sm">风险矩阵（Impact × Probability）</h3>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-red-100 border border-red-300" />高危区</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-amber-50 border border-amber-200" />中危区</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-green-50 border border-green-200" />低危区</span>
          </div>
        </div>
        <p className="text-xs text-berk-muted mb-4">横轴为发生概率，纵轴为影响程度，右上角为最高风险区域</p>
        <RiskMatrix />
      </div>

      {/* 2024→2025 年度对比摘要 */}
      <div className="bg-white rounded-xl border border-berk-border p-5">
        <h3 className="font-semibold text-berk-navy text-sm mb-4">2024 → 2025 年报风险因素变化摘要</h3>
        <div className="space-y-3">
          {riskDetails.filter(r => r.yoy === 'changed').map(r => (
            <div key={r.id} className="flex items-start gap-3 text-sm">
              <ArrowRight size={14} className="text-amber-500 mt-0.5 shrink-0" />
              <div>
                <span className="font-medium text-berk-navy">{r.category}：</span>
                <span className="text-slate-600">{r.yoyNote}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-3 border-t border-berk-border/50">
          <p className="text-xs text-berk-muted">
            对比基准：Berkshire Hathaway 2024 Annual Report (10-K, FY ended Dec 31, 2024) Item 1A Risk Factors。
            其余 {riskDetails.filter(r => r.yoy === 'unchanged').length} 项风险因素表述与2024年报基本一致。
          </p>
        </div>
      </div>

      {/* 通用商业风险 */}
      <div className="bg-white rounded-xl border border-berk-border p-5">
        <h3 className="font-semibold text-berk-navy mb-4">通用商业风险（General Business Risks）</h3>
        <div className="space-y-3">
          {generalRisks.map(r => <RiskItem key={r.id} risk={r} />)}
        </div>
      </div>

      {/* 受监管行业风险 */}
      <div className="bg-white rounded-xl border border-berk-border p-5">
        <h3 className="font-semibold text-berk-navy mb-4">受监管行业风险（Regulated Business Risks）</h3>
        <div className="space-y-3">
          {regulatedRisks.map(r => <RiskItem key={r.id} risk={r} />)}
        </div>
      </div>

      <footer className="border-t border-berk-border pt-4 pb-2">
        <p className="text-berk-muted text-xs text-center">
          数据来源：Berkshire Hathaway 2025 Annual Report（10-K）Item 1A Risk Factors (K-24~K-28) + 2024 Annual Report 对比。
          风险等级为编者基于年报内容的主观评估，不构成投资建议。
        </p>
      </footer>
    </div>
  )
}
