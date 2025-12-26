"use client";

import { useEffect, useState } from "react";
import { Navbar } from "./dashboard/navbar";
import { UploadSection } from "./dashboard/upload-section";
import { ProgressBar } from "./dashboard/progress-bar";
import { FilterSection } from "./dashboard/filter-section";
import { VideoGrid } from "./dashboard/video-grid";
import { OrganizationControl } from "./dashboard/organization-control";
import { FlaggedVideos } from "./dashboard/flagged-videos";
import { UserManagement } from "./dashboard/user-management";
import api from "@/services/api";
import { decodeToken } from "@/utils/auth";


interface DashboardPageProps {
  userRole: "admin" | "editor" | "viewer";
  onLogout: () => void;
}

interface Video {
  _id: string;
  title: string;
  status: "processing" | "ready";
  sensitivity: "safe" | "flagged";
  uploadedBy?: string;
}

interface User {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
  createdAt: string;
}

export function DashboardPage({ userRole, onLogout }: DashboardPageProps) {
  const [videos, setVideos] = useState<Video[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentUserId, setCurrentUserId] = useState<string | undefined>();

  const [statusFilter, setStatusFilter] =
    useState<"all" | "processing" | "ready">("all");

  const [sensitivityFilter, setSensitivityFilter] =
    useState<"all" | "safe" | "flagged">("all");

  const [activeAdminTab, setActiveAdminTab] =
    useState<"flagged" | "users" | "organization">("flagged");

  /* -------------------- LOAD CURRENT USER -------------------- */
  useEffect(() => {
    const decoded = decodeToken();
    if (decoded?.id) {
      setCurrentUserId(decoded.id);
    }
  }, []);

  /* -------------------- LOAD VIDEOS -------------------- */
  const fetchVideos = async () => {
    const res = await api.get("/videos");
    setVideos(res.data);
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  /* -------------------- LOAD USERS (ADMIN ONLY) -------------------- */
  useEffect(() => {
    if (userRole === "admin") {
      api.get("/users").then((res) => setUsers(res.data));
    }
  }, [userRole]);

  /* -------------------- FILTERS -------------------- */
  const filteredVideos = videos.filter((v) => {
    const statusMatch = statusFilter === "all" || v.status === statusFilter;
    const sensitivityMatch =
      sensitivityFilter === "all" || v.sensitivity === sensitivityFilter;
    return statusMatch && sensitivityMatch;
  });

  const flaggedVideos = videos.filter((v) => v.sensitivity === "flagged");

  /* -------------------- ACTIONS -------------------- */
  const handleReviewFlaggedVideo = async (
    videoId: string,
    action: "approve" | "remove"
  ) => {
    if (action === "approve") {
      await api.patch(`/videos/${videoId}/approve`);
    } else {
      await api.delete(`/videos/${videoId}`);
    }
    fetchVideos();
  };

  const handleUpload = async (title: string, file: File) => {
    setIsProcessing(true);
    setProgress(0);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("video", file);

    const res = await api.post("/videos/upload", formData);
    setVideos((prev) => [res.data.video, ...prev]);

    setProgress(100);
    setIsProcessing(false);
  };

  const handleRemoveUser = async (userId: string) => {
    await api.delete(`/users/${userId}`);
    const res = await api.get("/users");
    setUsers(res.data);
  };

  const handleChangeUserRole = async (
    userId: string,
    newRole: "admin" | "editor" | "viewer"
  ) => {
    await api.patch(`/users/${userId}/role`, { role: newRole });
    const res = await api.get("/users");
    setUsers(res.data);
  };

  const handleToggleUserStatus = async (userId: string) => {
    await api.patch(`/users/${userId}/status`);
    const res = await api.get("/users");
    setUsers(res.data);
  };

  /* -------------------- RENDER -------------------- */
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onLogout={onLogout} userRole={userRole} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {(userRole === "admin" || userRole === "editor") && (
          <>
            <UploadSection onUpload={handleUpload} disabled={isProcessing} />
            {isProcessing && <ProgressBar progress={progress} />}
          </>
        )}

        <div className="mt-8">
          <FilterSection
            statusFilter={statusFilter}
            sensitivityFilter={sensitivityFilter}
            onStatusChange={setStatusFilter}
            onSensitivityChange={setSensitivityFilter}
          />
        </div>

        <VideoGrid
          videos={filteredVideos}
          userRole={userRole}
          currentUserId={currentUserId}
          onRefresh={fetchVideos}
        />

        {userRole === "admin" && (
          <div className="mt-12 border-t pt-8">
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setActiveAdminTab("flagged")}
                className={`px-4 py-2 rounded ${
                  activeAdminTab === "flagged"
                    ? "bg-red-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                Flagged Videos ({flaggedVideos.length})
              </button>

              <button
                onClick={() => setActiveAdminTab("users")}
                className={`px-4 py-2 rounded ${
                  activeAdminTab === "users"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                Users
              </button>

              <button
                onClick={() => setActiveAdminTab("organization")}
                className={`px-4 py-2 rounded ${
                  activeAdminTab === "organization"
                    ? "bg-purple-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                Organization
              </button>
            </div>

            {activeAdminTab === "flagged" && (
              <FlaggedVideos
                videos={flaggedVideos}
                onReview={handleReviewFlaggedVideo}
              />
            )}

            {activeAdminTab === "users" && (
              <UserManagement
                users={users}
                onRemoveUser={handleRemoveUser}
                onChangeRole={handleChangeUserRole}
                onToggleStatus={handleToggleUserStatus}
              />
            )}

            {activeAdminTab === "organization" && <OrganizationControl />}
          </div>
        )}
      </main>
    </div>
  );
}
