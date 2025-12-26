# 🎥 Video Streaming & Moderation Platform

A full-stack **Video Streaming & Moderation Platform** designed with **role-based access control**, real-time video processing, and administrative moderation features.  
This project allows organizations to securely upload, process, stream, and manage videos with different access levels for users.

---

## 📌 Problem Statement

Organizations often require a secure internal system to:
- Upload and stream videos
- Control access based on user roles
- Review and moderate sensitive content
- Manage users within an organization

This project solves the above problem by providing a **role-based video platform** with **Admin, Editor, and Viewer** roles, ensuring secure content handling and efficient moderation.

---

## 🎯 Objectives

- Build a secure video streaming system
- Implement role-based access control
- Enable video moderation workflows
- Provide an admin dashboard for management
- Ensure scalability and clean architecture

---

## 🧩 User Roles & Permissions

| Role   | Permissions |
|------|-------------|
| **Viewer** | View and stream videos |
| **Editor** | Upload videos, edit own video title |
| **Admin** | Full access: user management, flagged video review, organization settings |

---

## 🚀 Features

### 🔐 Authentication & Authorization
- JWT-based authentication
- Secure role-based access control
- Protected backend routes

### 🎥 Video Management
- Video upload using multipart/form-data
- Video processing status (`processing → ready`)
- Secure HTTP video streaming
- Sensitivity status (`safe / flagged`)

### 🛡 Moderation (Admin)
- Review flagged videos
- Approve or delete videos
- Maintain content safety

### 👥 User Management (Admin)
- View all users in organization
- Change user roles
- Activate / deactivate users
- Remove users

### 🏢 Organization Management (Admin)
- View organization details
- Update organization name

### 📊 Dashboard
- Role-based UI
- Video filtering (status & sensitivity)
- Real-time progress updates
- Clean and responsive design

---


- Frontend and backend are **decoupled**
- Database hosted on **MongoDB Atlas**
- Backend handles authentication, authorization, and streaming

---

## 🧰 Tech Stack

### Frontend
- React (Vite)
- TypeScript
- Tailwind CSS
- Axios
- Socket.IO Client

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- Multer
- FFmpeg (processing)
- Socket.IO

---


---

## ⚙️ Environment Setup

### Backend `.env`
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```
### Frontend `.env`
```
VITE_API_URL=http://localhost:5000/api
```

### How to run the project
```
 In cmd:
```
- cd backend
- npm install
- npm run dev

backend runs at : http://localhost:5000

### How to run frontend
```
 In cmd:
```
- cd frontend
- npm install
- npm run dev

frontend runs at : http://localhost:5173

### API Overview

# Authentication
- POST /api/auth/register
- POST /api/auth/login

# Videos
- POST   /api/videos/upload
- GET    /api/videos
- GET    /api/stream/:videoId
- PATCH  /api/videos/:id/approve
- DELETE /api/videos/:id

# Users (Admin)
- POST   /api/videos/upload
- GET    /api/videos
- GET    /api/stream/:videoId
- PATCH  /api/videos/:id/approve
- DELETE /api/videos/:id

# Organization (Admin)
- GET    /api/organization
- PATCH  /api/organization

