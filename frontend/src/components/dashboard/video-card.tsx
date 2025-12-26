"use client"

import { useState } from "react"
import api from "@/services/api"

interface Video {
  _id: string
  title: string
  status: "processing" | "ready"
  sensitivity: "safe" | "flagged"
  uploadedBy?: string | { _id: string }
}

interface VideoCardProps {
  video: Video
  userRole: "admin" | "editor" | "viewer"
  currentUserId?: string
  onUpdated: () => void
}

export function VideoCard({
  video,
  userRole,
  currentUserId,
  onUpdated,
}: VideoCardProps) {
  const [showPlayer, setShowPlayer] = useState(false)
  const [editingTitle, setEditingTitle] = useState(false)
  const [title, setTitle] = useState(video.title)
  const [saving, setSaving] = useState(false)
  const [fileUploading, setFileUploading] = useState(false)

  // normalize uploadedBy
  const uploadedById =
    typeof video.uploadedBy === "string"
      ? video.uploadedBy
      : video.uploadedBy?._id?.toString()

  const isOwner = uploadedById === currentUserId?.toString()

  const canEdit =
    userRole === "admin" || (userRole === "editor" && isOwner)

  const canDelete = userRole === "admin" // change if editor delete allowed

  /* -------------------- UPDATE TITLE -------------------- */
  const handleTitleSave = async () => {
    if (!title.trim()) return

    setSaving(true)
    await api.patch(`/videos/${video._id}`, { title })
    setSaving(false)
    setEditingTitle(false)
    onUpdated()
  }

  /* -------------------- REPLACE VIDEO FILE -------------------- */
  const handleFileReplace = async (file: File) => {
    const formData = new FormData()
    formData.append("video", file)

    setFileUploading(true)
    await api.patch(`/videos/${video._id}/file`, formData)
    setFileUploading(false)
    onUpdated()
  }

  /* -------------------- DELETE VIDEO -------------------- */
  const handleDelete = async () => {
    const ok = confirm("Are you sure you want to delete this video?")
    if (!ok) return

    await api.delete(`/videos/${video._id}`)
    onUpdated()
  }

  return (
    <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
      {/* Video */}
      <div className="bg-gray-900 aspect-video flex items-center justify-center">
        {video.status === "ready" && !showPlayer && (
          <button onClick={() => setShowPlayer(true)} className="text-white">
            ▶ Play
          </button>
        )}

        {showPlayer && (
          <video
            src={`http://localhost:5000/api/stream/${video._id}`}
            controls
            autoPlay
            className="w-full h-full"
            onEnded={() => setShowPlayer(false)}
          />
        )}

        {video.status === "processing" && (
          <p className="text-white">Processing…</p>
        )}
      </div>

      {/* Body */}
      <div className="p-4 space-y-3">
        {/* Title */}
        {editingTitle ? (
          <div className="space-y-2">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border px-3 py-2 rounded"
            />
            <button
              onClick={handleTitleSave}
              disabled={saving}
              className="text-sm bg-blue-600 text-white px-3 py-1 rounded"
            >
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        ) : (
          <h3 className="font-semibold text-gray-900 line-clamp-2">
            {video.title}
          </h3>
        )}

        {/* Action buttons */}
        {canEdit && video.status === "ready" && (
          <div className="flex gap-3 text-sm">
            {!editingTitle && (
              <button
                onClick={() => setEditingTitle(true)}
                className="text-blue-600"
              >
                Edit title
              </button>
            )}

            <label className="text-green-600 cursor-pointer">
              {fileUploading ? "Uploading…" : "Replace video"}
              <input
                type="file"
                accept="video/*"
                hidden
                onChange={(e) =>
                  e.target.files && handleFileReplace(e.target.files[0])
                }
              />
            </label>

            {canDelete && (
              <button
                onClick={handleDelete}
                className="text-red-600"
              >
                Delete
              </button>
            )}
          </div>
        )}

        {/* Status */}
        <div className="flex gap-2">
          <span className="px-2 py-1 text-xs bg-gray-200 rounded">
            {video.status}
          </span>
          <span className="px-2 py-1 text-xs bg-gray-200 rounded">
            {video.sensitivity}
          </span>
        </div>
      </div>
    </div>
  )
}
