import clsx from 'clsx'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface Props {
  label: string
  value: string
  change: string
  up: boolean
  sub: string
}

export default function MetricCard({ label, value, change, up, sub }: Props) {
  return (
    <div className="bg-white rounded-xl border border-berk-border p-5 hover:shadow-md transition-shadow">
      <p className="text-berk-muted text-xs font-medium uppercase tracking-wide">{label}</p>
      <p className="text-2xl font-bold text-berk-navy mt-2 leading-none">{value}</p>
      <div className="flex items-center justify-between mt-3">
        <p className="text-berk-muted text-xs">{sub}</p>
        <span className={clsx(
          'flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full',
          up ? 'bg-green-50 text-berk-green' : 'bg-red-50 text-berk-red'
        )}>
          {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {change}
        </span>
      </div>
    </div>
  )
}
