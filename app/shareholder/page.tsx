'use client'
import {
  Shield, TrendingUp, Umbrella, Database,
  BarChart2, Users, Quote, BookOpen, ChevronDown, ChevronUp,
} from 'lucide-react'
import { useState } from 'react'
import clsx from 'clsx'
import { letterThemes, letterStats, shareholderLetterHighlights } from '@/data/berkshire'

const iconMap: Record<string, React.ElementType> = {
  'shield':      Shield,
  'trending-up': TrendingUp,
  'umbrella':    Umbrella,
  'database':    Database,
  'bar-chart':   BarChart2,
  'users':       Users,
}

function ThemeCard({ theme }: { theme: typeof letterThemes[0] }) {
  const [expanded, setExpanded] = useState(false)
  const Icon = iconMap[theme.icon] ?? Shield
  return (
    <div className={clsx(
      'bg-white rounded-xl border p-5 flex flex-col gap-3 transition-shadow hover:shadow-md cursor-pointer',
      expanded ? theme.borderColor : 'border-berk-border'
    )}
      onClick={() => setExpanded(v => !v)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className={clsx('w-9 h-9 rounded-lg flex items-center justify-center shrink-0', theme.bgColor)}>
          <Icon size={18} className={theme.textColor} />
        </div>
        <span className={clsx('text-xs font-medium px-2 py-0.5 rounded-full border mt-1 shrink-0', theme.bgColor, theme.borderColor, theme.textColor)}>
          P.{theme.page}
        </span>
      </div>
      <div>
        <h3 className="font-semibold text-berk-navy text-sm mb-1.5">{theme.title}</h3>
        <p className="text-slate-600 text-sm leading-relaxed">{theme.summary}</p>
      </div>
      {expanded && (
        <div className="rounded-lg p-3 text-sm leading-relaxed border bg-amber-50 border-amber-200 text-amber-700">
          {theme.detail}
        </div>
      )}
      <div className="flex items-center gap-1 text-berk-muted text-xs mt-auto">
        {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        {expanded ? '收起' : '展开详解'}
      </div>
    </div>
  )
}

export default function ShareholderPage() {
  return (
    <div className="p-8 space-y-8">

      {/* 页眉 */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-berk-navy">股东信解读</h1>
          <p className="text-berk-muted text-sm mt-1">
            Gregory E. Abel · 首封致股东信 · 2026年2月28日发布
          </p>
        </div>
        <div className="flex items-center gap-2 bg-berk-navy text-white text-xs font-medium px-3 py-1.5 rounded-full">
          <BookOpen size={13} />
          FY2025 Annual Report
        </div>
      </div>

      {/* 信件背景 */}
      <section className="grid grid-cols-3 gap-6">
        {/* 背景介绍 */}
        <div className="col-span-2 bg-white rounded-xl border border-berk-border p-6">
          <h2 className="font-semibold text-berk-navy text-sm mb-3">信件背景</h2>
          <p className="text-slate-600 text-sm leading-relaxed mb-4">
            2025年是伯克希尔历史上的转折之年。沃伦·巴菲特在年会上正式宣布由
            <span className="text-berk-navy font-medium"> Gregory E. Abel </span>
            接任CEO，结束了长达六十年的掌舵生涯。这封致股东信是 Abel 作为CEO发出的第一封信，
            全文约22页，着重强调管理文化的延续性与受托精神，而非具体的财务数字。
          </p>
          <p className="text-slate-600 text-sm leading-relaxed">
            与巴菲特历年信件的风格有所不同，Abel 的叙述更为结构化，以六大主题为主线，
            系统阐释了伯克希尔在新领导层下的经营理念与战略方向。信中反复出现的核心词汇是
            <span className="text-berk-navy font-medium">「受托」</span>与
            <span className="text-berk-navy font-medium">「文化」</span>，
            传递出管理层换届后的信心与延续性。
          </p>
        </div>

        {/* 信件速览 */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200 p-6">
          <h2 className="font-semibold text-sm mb-4 text-berk-navy">信件速览</h2>
          <div className="space-y-3">
            {letterStats.map(s => (
              <div key={s.label} className="flex items-start justify-between gap-2">
                <span className="text-berk-muted text-xs">{s.label}</span>
                <span className="text-berk-navy text-xs font-medium text-right">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 六大主题 */}
      <section>
        <h2 className="text-sm font-semibold text-berk-muted uppercase tracking-wide mb-3">六大核心主题</h2>
        <p className="text-berk-muted text-xs mb-4">点击卡片可展开详细解读</p>
        <div className="grid grid-cols-3 gap-4">
          {letterThemes.map(theme => (
            <ThemeCard key={theme.title} theme={theme} />
          ))}
        </div>
      </section>

      {/* 精选引言 */}
      <section>
        <h2 className="text-sm font-semibold text-berk-muted uppercase tracking-wide mb-4">精选原文引言</h2>
        <div className="grid grid-cols-2 gap-4">
          {shareholderLetterHighlights.map((h, i) => (
            <div key={i} className="bg-white rounded-xl border border-berk-border p-6 hover:shadow-md transition-shadow flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <Quote size={18} className="text-berk-accent" />
                <span className="text-xs font-medium text-berk-accent bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                  {h.theme}
                </span>
              </div>
              {/* 英文原文 */}
              <p className="text-berk-navy text-sm leading-relaxed font-serif italic">
                "{h.quoteEn}"
              </p>
              {/* 中文翻译 */}
              <p className="text-slate-600 text-sm leading-relaxed border-l-2 border-berk-accent pl-3">
                {h.quote}
              </p>
              <div className="flex justify-end pt-2 border-t border-berk-border">
                <span className="text-xs text-berk-muted">P.{h.page}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 底部说明 */}
      <footer className="border-t border-berk-border pt-4 pb-2">
        <p className="text-berk-muted text-xs text-center">
          内容为学习用途的解读与摘录，原文参见 Berkshire Hathaway 2025 Annual Report 致股东信（2026年2月28日）。
          引言已酌情简化翻译，不代表官方译文。
        </p>
      </footer>
    </div>
  )
}
