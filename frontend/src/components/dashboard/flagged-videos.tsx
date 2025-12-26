"use client"

import { Button } from "@/components/ui/button"

interface Video {
  _id: string
  title: string
  status: "processing" | "ready"
  sensitivity: "safe" | "flagged"
  uploadedBy?: string
}

interface FlaggedVideosProps {
  videos: Video[]
  onReview: (videoId: string, action: "approve" | "remove") => void
}

export function FlaggedVideos({ videos, onReview }: FlaggedVideosProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Flagged Videos Review
      </h2>

      {videos.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-green-600 font-semibold">
            All videos are safe. No flagged content.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {videos.map((video) => (
            <div
              key={video._id}
              className="bg-gray-50 border border-red-200 rounded-lg p-4 flex items-center justify-between"
            >
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">
                  {video.title}
                </h3>
                <p className="text-sm text-gray-600">
                  Uploaded by: {video.uploadedBy || "Unknown"}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Status: {video.status}
                </p>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => onReview(video._id, "approve")}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                >
                  Approve
                </Button>

                <Button
                  onClick={() => onReview(video._id, "remove")}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                >
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
