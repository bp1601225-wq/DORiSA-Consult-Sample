import type { ReactNode } from 'react'
import { Navigate } from 'react-router'
import { authClient, isAdminUser } from '../lib/auth-client'

export default function ProtectedRoute({
  children,
}: {
  children: ReactNode
}) {
  const { data: session, isPending } = authClient.useSession()

  if (isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FBF8F2]">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#14213E]/15 border-t-amber-600" />
          <p className="text-sm font-medium text-[#14213E]">
            Loading...
          </p>
        </div>
      </main>
    )
  }

  if (!session || !isAdminUser(session.user)) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}