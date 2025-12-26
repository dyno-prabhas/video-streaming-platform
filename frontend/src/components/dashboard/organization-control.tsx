"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import api from "@/services/api"

interface Organization {
  _id: string
  name: string
}

export function OrganizationControl() {
  const [organization, setOrganization] = useState<Organization | null>(null)
  const [saving, setSaving] = useState(false)

  // Load organization
  useEffect(() => {
    api.get("/organization").then((res) => {
      setOrganization(res.data)
    })
  }, [])

  const handleSave = async () => {
    if (!organization) return

    setSaving(true)
    await api.patch("/organization", { name: organization.name })
    setSaving(false)
  }

  if (!organization) {
    return (
      <div className="bg-white border rounded-lg p-6">
        Loading organization...
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Organization Settings
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold mb-2">
            Organization Name
          </label>
          <input
            type="text"
            value={organization.name}
            onChange={(e) =>
              setOrganization({ ...organization, name: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        <Button
          onClick={handleSave}
          disabled={saving}
          className="bg-purple-600 text-white px-6 py-2 rounded-lg"
        >
          {saving ? "Saving..." : "Save"}
        </Button>
      </div>
    </div>
  )
}
