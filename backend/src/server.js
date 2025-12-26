import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import videoRoutes from "./routes/video.routes.js";
import streamRoutes from "./routes/stream.routes.js";
import orgRoutes from "./routes/org.routes.js"
import userRoutes from "./routes/user.routes.js"


import errorHandler from "./middleware/errorHandler.js";


import http from "http";
import { Server } from "socket.io";



dotenv.config();

connectDB(); 

const app = express();

// Implementing Socket.io 
const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: "*",
  }
});

// make io accessible globally
app.set("io", io)

io.on("connection", (socket) => {
  console.log("🟢 Client connected:", socket.id);

  socket.on("join-video", (videoId) => {
    socket.join(videoId);
    console.log(`Socket joined room: ${videoId}`);
  })

  socket.on("disconnect", () => {
    console.log("🔴 Client disconnected:", socket.id);
  });
});

app.use(cors({
    origin: [
      "http://localhost:5173",
      "https://video-streaming.vercel.app",
    ],
    credentials: true,
  }));
app.use(express.json());

app.use("/uploads", express.static("uploads"));


// auth routes 
app.use("/api/auth", authRoutes);

// video routes
app.use("/api/videos", videoRoutes);

// stream routes
app.use("/api/stream", streamRoutes);

// org routes
app.use("/api/organization", orgRoutes);

// user routes
app.use("/api/users", userRoutes);



app.get("/api/health", (req, res) => {
  res.json({ status: "Backend is running 🚀" });
}); 

app.get("/api/error-test", (req, res, next) => {
  next(new Error("Test error handling"));
});


app.use(errorHandler);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
