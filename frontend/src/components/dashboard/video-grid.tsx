"use client"

import { VideoCard } from "./video-card"

export interface Video {
  _id: string
  title: string
  status: "processing" | "ready"
  sensitivity: "safe" | "flagged"
  uploadedBy?: string
}

interface VideoGridProps {
  videos: Video[]
  userRole: "admin" | "editor" | "viewer"
  currentUserId?: string
  onRefresh: () => void
}

export function VideoGrid({
  videos,
  userRole,
  currentUserId,
  onRefresh,
}: VideoGridProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">
        Video Library{" "}
        {videos.length > 0 && (
          <span className="text-gray-500">({videos.length})</span>
        )}
      </h2>

      {videos.length === 0 ? (
        <div className="bg-white rounded-lg border p-12 text-center">
          <p className="text-gray-500">
            No videos match the selected filters
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <VideoCard
              key={video._id}
              video={video}
              userRole={userRole}
              currentUserId={currentUserId}
              onUpdated={onRefresh}
            />
          ))}
        </div>
      )}
    </div>
  )
}
