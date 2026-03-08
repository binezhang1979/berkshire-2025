import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/Sidebar'

export const metadata: Metadata = {
  title: '伯克希尔·哈撒韦 2025年报解读',
  description: '伯克希尔·哈撒韦 FY2024 年报可视化解读——股东信、财务数据、资产分布、子公司经营、风险提示',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="flex min-h-screen bg-berk-light">
        <Sidebar />
        <main className="flex-1 ml-64 min-h-screen overflow-y-auto">
          {children}
        </main>
      </body>
    </html>
  )
}
