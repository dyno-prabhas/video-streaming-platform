"use client"

import type React from "react"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"

interface UploadSectionProps {
  onUpload: (title: string, file: File) => void
  disabled: boolean
}

export function UploadSection({ onUpload, disabled }: UploadSectionProps) {
  const [title, setTitle] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
    }
  }

  const handleUpload = () => {
    if (!title || !file || disabled) return

    onUpload(title, file)

    // reset state
    setTitle("")
    setFile(null)

    // reset file input value
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Upload Video
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Video Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter video title..."
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Select Video File
          </label>

          <div className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all">
            <input
              ref={fileInputRef}
              id="video-input"
              type="file"
              accept="video/*"
              onChange={handleFileChange}
              className="hidden"
            />

            <label htmlFor="video-input" className="cursor-pointer block">
              <p className="text-gray-600">
                {file ? file.name : "Click to select a video"}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                MP4, WebM, MKV supported
              </p>
            </label>
          </div>
        </div>

        <Button
          type="button"
          onClick={handleUpload}
          disabled={disabled || !title || !file}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg disabled:opacity-50"
        >
          {disabled ? "Processing..." : "Upload Video"}
        </Button>
      </div>
    </div>
  )
}
