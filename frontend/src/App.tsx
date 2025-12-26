"use client"

import { useState } from "react"
import { AuthPage } from "./components/auth-page"
import { DashboardPage } from "./components/dashboard-page"
import { getUserRole, type UserRole } from "./utils/auth"

export default function Home() {
  // ✅ initialize once
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return !!localStorage.getItem("access")
  })

  const [userRole, setUserRole] = useState<UserRole>(() => {
    return getUserRole()
  })

  const handleAuthSuccess = () => {
    setIsAuthenticated(true)
    setUserRole(getUserRole())
  }

  const handleLogout = () => {
    localStorage.removeItem("access")
    setIsAuthenticated(false)
    setUserRole("viewer")
  }

  if (!isAuthenticated) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />
  }

  return <DashboardPage userRole={userRole} onLogout={handleLogout} />
}
