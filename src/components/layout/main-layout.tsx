"use client"

import { useState } from "react"
import { Header } from "./header"
import { BottomNavigation } from "./bottom-navigation"
import { useAuth } from "@/lib/auth-context"
import { cn } from "@/lib/utils"

interface MainLayoutProps {
  children: React.ReactNode
  title?: string
  showHeader?: boolean
  showBottomNav?: boolean
  className?: string
}

export function MainLayout({
  children,
  title,
  showHeader = true,
  showBottomNav = true,
  className,
}: MainLayoutProps) {
  const { user, loading } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {showHeader && (
        <Header
          title={title}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />
      )}

      <main
        className={cn(
          "flex-1",
          showHeader && "pt-16", // Account for fixed header
          showBottomNav && "pb-16", // Account for fixed bottom nav
          className
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </div>
      </main>

      {showBottomNav && <BottomNavigation />}
    </div>
  )
}