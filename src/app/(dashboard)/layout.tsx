'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/dashboard/sidebar'
import { Header } from '@/components/dashboard/header'
import { QuickAddModal } from '@/components/dashboard/quick-add-modal'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Sidebar />
      <div className="lg:pl-[260px] transition-all duration-300">
        <Header onAddClick={() => setIsAddModalOpen(true)} />
        <main className="p-6">{children}</main>
      </div>
      <QuickAddModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  )
}
