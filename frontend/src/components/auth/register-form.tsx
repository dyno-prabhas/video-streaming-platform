"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import api from "@/services/api"



interface Organization {
  _id: string
  name: string
}

interface RegisterFormProps {
  onSuccess: () => void
}

export function RegisterForm({ onSuccess }: RegisterFormProps) {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [organizationName, setOrganizationName] = useState("")
  const [organizations, setOrganizations] = useState<Organization[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    api.get("/orgs").then((res) => setOrganizations(res.data))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (password !== confirmPassword) return
    if (!organizationName) return

    try {
      setLoading(true)

      const res = await api.post("/auth/register", {
        name: fullName,
        email,
        password,
        organizationName,
        role: "viewer",
      })

      localStorage.setItem("access", res.data.token)
      onSuccess()
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        required
        className="w-full px-4 py-2 border rounded-lg"
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="w-full px-4 py-2 border rounded-lg"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="w-full px-4 py-2 border rounded-lg"
      />

      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        required
        className="w-full px-4 py-2 border rounded-lg"
      />

      <select
        value={organizationName}
        onChange={(e) => setOrganizationName(e.target.value)}
        required
        className="w-full px-4 py-2 border rounded-lg"
      >
        <option value="">Select Organization</option>
        {organizations.map((org) => (
          <option key={org._id} value={org.name}>
            {org.name}
          </option>
        ))}
      </select>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white"
      >
        {loading ? "Creating..." : "Create Account"}
      </Button>
    </form>
  )
}
