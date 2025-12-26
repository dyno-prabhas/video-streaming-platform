"use client"

import { Button } from "@/components/ui/button"

interface User {
  _id: string
  name: string
  email: string
  role: "admin" | "editor" | "viewer"
  createdAt: string
}

interface UserManagementProps {
  users: User[]
  onRemoveUser: (userId: string) => void
  onChangeRole: (
    userId: string,
    newRole: "admin" | "editor" | "viewer"
  ) => void
  onToggleStatus: (userId: string) => void
}

export function UserManagement({
  users,
  onRemoveUser,
  onChangeRole,
}: UserManagementProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        User Management
      </h2>

      {users.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No users found</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold">
                  Joined
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium">
                    {user.name}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {user.email}
                  </td>

                  <td className="px-6 py-4 text-sm">
                    <select
                      value={user.role}
                      onChange={(e) =>
                        onChangeRole(
                          user._id,
                          e.target.value as "admin" | "editor" | "viewer"
                        )
                      }
                      className="px-3 py-1 border rounded-lg text-sm"
                    >
                      <option value="viewer">Viewer</option>
                      <option value="editor">Editor</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-6 py-4 flex gap-2">
                    <Button
                      onClick={() => onRemoveUser(user._id)}
                      className="text-xs px-3 py-1 bg-red-100 text-red-700"
                    >
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
