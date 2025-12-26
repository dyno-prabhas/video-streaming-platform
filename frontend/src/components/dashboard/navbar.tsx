"use client"

import { Button } from "@/components/ui/button"

interface NavbarProps {
  onLogout: () => void
  userRole: "admin" | "editor" | "viewer"
}

export function Navbar({ onLogout, userRole }: NavbarProps) {
  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-purple-100 text-purple-700"
      case "editor":
        return "bg-blue-100 text-blue-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Video Processing Platform</h1>
        <div className="flex items-center gap-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getRoleColor(userRole)}`}>
            {userRole}
          </span>
          <Button
            onClick={onLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Logout
          </Button>
        </div>
      </div>
    </nav>
  )
}
