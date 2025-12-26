import express from "express";

import restrictTo from "../middleware/rbac.js";
// import upload from "../config/multer.js";
import { uploadVideo, getVideos, updateVideo, deleteVideo, approveVideo, replaceVideoFile } from "../controllers/video.controller.js";
import Video from "../models/Video.js";
import { protect } from "../middleware/auth.js";
import multer from "multer";

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post(
  "/upload",
  protect,
  restrictTo("admin", "editor"),
  upload.single("video"),
  uploadVideo
);

router.get(
  "/",
  protect,
  restrictTo("admin", "editor", "viewer"),
  getVideos
);

router.patch(
  "/:id/file",
  protect,
  upload.single("video"),
  replaceVideoFile
);

router.patch(
  "/:id",
  protect,
  restrictTo("admin", "editor"),
  updateVideo
);

// approve flagged video (ADMIN only)
router.patch(
  "/:id/approve",
  protect,
  restrictTo("admin"),
  approveVideo
);

// delete video (ADMIN only)
router.delete(
  "/:id",
  protect,
  restrictTo("admin"),
  deleteVideo
);

// video.routes.js
router.get("/:id", protect, async (req, res) => {
  const video = await Video.findById(req.params.id);
  res.json(video);
});



export default router;
