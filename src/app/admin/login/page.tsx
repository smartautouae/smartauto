import type { Metadata } from 'next'
import { Suspense } from 'react'
import AdminLoginPage from './AdminLoginPage'

export const metadata: Metadata = {
  title: 'Login - Smart Auto Admin',
  robots: 'noindex, nofollow',
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <AdminLoginPage />
    </Suspense>
  )
}