'use client'
import dynamic from 'next/dynamic'
import {
  earningsOverview,
  insuranceUnderwritingSummary,
  geicoDetail,
  bhPrimaryDetail,
  bhrgDetail,
  insuranceInvestmentIncome,
  bnsfDetail,
  bheDetail,
  mfgServiceRetailSummary,
  investmentGainsSummary,
} from '@/data/berkshire'

const SegmentEarningsChart = dynamic(() => import('@/components/charts/SegmentEarningsChart'), { ssr: false })

const stripe = (i: number) => i % 2 === 1 ? 'bg-blue-50' : 'bg-white'

function fmt(v: number | null | undefined) {
  if (v == null) return '—'
  return `$${v.toLocaleString()}M`
}

function SubTable({ title, subtitle, years, rows }: { title: string; subtitle?: string; years: string[]; rows: any[] }) {
  return (
    <div>
      <div className="mb-3">
        <h3 className="font-semibold text-berk-navy">{title}</h3>
        {subtitle && <p className="text-xs text-berk-muted mt-1">{subtitle}</p>}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-berk-border">
              <th className="text-left py-2.5 pr-6 font-semibold text-berk-navy w-1/2">项目</th>
              {years.map(y => (
                <th key={y} className="text-right py-2.5 px-4 font-semibold text-berk-navy">{y}年</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row: any, i: number) => {
              const isBold = 'bold' in row && row.bold
              const isIndent = 'indent' in row && row.indent
              const isPct = 'pct' in row && row.pct
              return (
                <tr key={i} className={`border-b border-berk-border/50 ${stripe(i)} ${isBold ? 'font-semibold' : ''} ${isIndent ? 'text-slate-500' : 'text-slate-600'}`}>
                  <td className={`py-2.5 pr-6 ${isIndent ? 'pl-6' : ''}`}>{row.label}</td>
                  {row.values.map((v: number, j: number) => (
                    <td key={j} className={`py-2.5 px-4 text-right tabular-nums ${!isPct && v < 0 ? 'text-red-600' : ''}`}>
                      {isPct ? `${v}%` : fmt(v)}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function SubsidiariesPage() {
  const y = earningsOverview.years
  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-berk-navy">子公司经营</h1>
        <p className="text-slate-600 text-sm mt-1">各业务板块营业利润明细，数据来源于伯克希尔哈撒韦2025年报（10-K MD&A）。</p>
      </div>

      <div className="bg-white rounded-xl border border-berk-border p-6 space-y-10">
        {/* 趋势图 */}
        <div>
          <h3 className="font-semibold text-berk-navy mb-3">子公司营业利润（Operating Earnings）明细</h3>
          <div className="h-80 bg-white rounded-lg border border-berk-border p-2">
            <SegmentEarningsChart />
          </div>
        </div>

        {/* 1. K-34 总览表 */}
        <SubTable title="归属伯克希尔股东净利润分项（税后）" subtitle="来源：K-34" years={y} rows={earningsOverview.rows} />

        {/* 2. K-35 保险承保汇总 */}
        <SubTable title="保险-税前承保利润汇总" subtitle="来源：K-35" years={y} rows={insuranceUnderwritingSummary.rows} />

        {/* 3. K-36 GEICO */}
        <SubTable title="GEICO 承保明细" subtitle="来源：K-36" years={y} rows={geicoDetail.rows} />
        <SubTable title="GEICO 关键比率" years={y} rows={geicoDetail.ratios} />

        {/* 4. K-37 BH Primary */}
        <SubTable title="BH Primary 承保明细" subtitle="来源：K-37" years={y} rows={bhPrimaryDetail.rows} />
        <SubTable title="BH Primary 关键比率" years={y} rows={bhPrimaryDetail.ratios} />

        {/* 5. K-38 BHRG */}
        <SubTable title="BHRG 承保利润分项" subtitle="来源：K-38" years={y} rows={bhrgDetail.summary} />
        <SubTable title="BHRG 财产/意外险明细" years={y} rows={bhrgDetail.pcDetail} />
        <SubTable title="BHRG 财产/意外险比率" years={y} rows={bhrgDetail.pcRatios} />

        {/* 6. K-40 保险投资收益 */}
        <SubTable title="保险投资收益" subtitle="来源：K-40" years={y} rows={insuranceInvestmentIncome.rows} />

        {/* 7. K-41 BNSF */}
        <SubTable title="BNSF 铁路经营明细" subtitle="来源：K-41" years={y} rows={bnsfDetail.rows} />

        {/* 8. K-44 BHE */}
        <SubTable title="BHE 损益表" subtitle="来源：K-44" years={y} rows={bheDetail.income} />
        <SubTable title="BHE 分部净利润" years={y} rows={bheDetail.segments} />

        {/* 9. K-46 制造、服务与零售 */}
        <SubTable title="制造、服务与零售收入汇总" subtitle="来源：K-46" years={y} rows={mfgServiceRetailSummary.rows} />
        <SubTable title="制造、服务与零售利润汇总" years={y} rows={mfgServiceRetailSummary.earnings} />

        {/* 10. K-54 投资损益 */}
        <SubTable title="投资损益汇总" subtitle="来源：K-54" years={y} rows={investmentGainsSummary.rows} />

        <p className="text-xs text-berk-muted">单位：百万美元（M）。数据来源：伯克希尔哈撒韦2025年报（10-K MD&A）。</p>
      </div>
    </div>
  )
}
