export type UserRole = "admin" | "editor" | "viewer"

export function getUserRole(): UserRole {
  const token = localStorage.getItem("access")
  if (!token) return "viewer"

  try {
    const payload = JSON.parse(atob(token.split(".")[1]))
    return payload.role as UserRole
  } catch {
    return "viewer"
  }
}


export const getUserId = () => {
  const token = localStorage.getItem("access")
  if (!token) return null
  return JSON.parse(atob(token.split(".")[1])).id
}


interface DecodedToken {
  id: string
  role: "admin" | "editor" | "viewer"
  organizationId: string
  exp: number
}

export const decodeToken = (): DecodedToken | null => {
  const token = localStorage.getItem("access")
  if (!token) return null

  try {
    const payload = token.split(".")[1]
    const decoded = JSON.parse(atob(payload))
    return decoded
  } catch {
    return null
  }
}
