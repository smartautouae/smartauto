import './admin.css'
import AdminSidebar from '@/components/admin/AdminSidebar'
import { headers } from 'next/headers'
import type { ReactNode } from 'react'

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = (await headers()).get('x-pathname')
  if (pathname === '/admin/login') {
    return <>{children}</>
  }

  return (
    <div className="admin-layout" style={{
      minHeight: '100dvh',
      background: 'var(--admin-bg)',
      color: 'var(--admin-text)',
      display: 'flex',
    }}>
      <AdminSidebar />

      <main style={{ flex: 1, minWidth: 0, padding: '2rem 1.5rem', overflowX: 'hidden' }}>
        {children}
      </main>
    </div>
  )
}