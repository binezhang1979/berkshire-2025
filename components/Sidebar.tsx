'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, FileText, BarChart2,
  PieChart, Building2, AlertTriangle, Briefcase,
} from 'lucide-react'
import clsx from 'clsx'

const nav = [
  { href: '/',                icon: LayoutDashboard, label: '概览' },
  { href: '/shareholder',     icon: FileText,        label: '股东信解读' },
  { href: '/financials',      icon: BarChart2,       label: '财务数据' },
  { href: '/subsidiaries',    icon: Building2,       label: '子公司经营情况' },
  { href: '/holdings',        icon: Briefcase,       label: '股票持仓及变动' },
  { href: '/risks',           icon: AlertTriangle,   label: '风险提示' },
]

export default function Sidebar() {
  const path = usePathname()
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-berk-navy text-white flex flex-col z-50">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-berk-accent rounded-lg flex items-center justify-center text-white font-bold text-sm">BH</div>
          <div>
            <p className="font-semibold text-sm leading-tight">伯克希尔·哈撒韦</p>
            <p className="text-berk-muted text-xs mt-0.5">2025 年报摘要</p>
            <p className="text-berk-muted text-xs">By Fuqiang & Claude</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map(({ href, icon: Icon, label }) => {
          const active = path === href
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all',
                active
                  ? 'bg-berk-accent text-white font-medium'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              )}
            >
              <Icon size={16} />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-white/10">
        <p className="text-white/40 text-xs">数据来源：SEC 10-K / 2025年报</p>
        <p className="text-white/40 text-xs mt-1">FY2024 · 截至 2024.12.31</p>
      </div>
    </aside>
  )
}
