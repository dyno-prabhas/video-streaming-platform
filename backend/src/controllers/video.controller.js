import Video from "../models/Video.js";
import processVideo from "../services/videoProcessor.js";
import catchAsync from "../utils/catchAsync.js";
import path from "path";

export const uploadVideo = catchAsync(async (req, res) => {

  const io = req.app.get("io");

  const video = await Video.create({
    title: req.body.title,
    filename: req.file.filename,
    originalName: req.file.originalname,
    mimetype: req.file.mimetype,
    size: req.file.size,
    uploadedBy: req.user.id,
    organizationId: req.user.organizationId,
    status: "processing",
    sensitivity: "pending"
  });

  // Trigger background processing
  const filePath = path.join("uploads", req.file.filename);
  processVideo(video._id, filePath, io);

  res.status(201).json({
    message: "Video uploaded & processing started",
    video,
  });
});


export const getVideos = async (req, res) => {
  const { status, sensitivity } = req.query;

  const filter = {
    organizationId: req.user.organizationId, // 🔐 tenant isolation
  };

  if (status) filter.status = status;
  if (sensitivity) filter.sensitivity = sensitivity;

  const videos = await Video.find(filter).sort({ createdAt: -1 });

  res.json(videos);
};

export const updateVideo = async (req, res) => {
  const video = await Video.findById(req.params.id);

  if (!video) {
    return res.status(404).json({ message: "Video not found" });
  }

  // 🔐 Editor can edit only their own video
  if (
    req.user.role === "editor" &&
    video.uploadedBy.toString() !== req.user.id
  ) {
    return res.status(403).json({ message: "Not allowed" });
  }

  // Admin can edit anything
  video.title = req.body.title || video.title;
  await video.save();

  res.json(video);
};

// ✅ ADMIN approves flagged video
export const approveVideo = async (req, res) => {
  const { id } = req.params;

  const video = await Video.findById(id);
  if (!video) {
    return res.status(404).json({ message: "Video not found" });
  }

  video.sensitivity = "safe";
  await video.save();

  res.json({ message: "Video approved", video });
};


// ✅ ADMIN deletes video
export const deleteVideo = async (req, res) => {
  const { id } = req.params;

  const video = await Video.findById(id);
  if (!video) {
    return res.status(404).json({ message: "Video not found" });
  }

  await video.deleteOne();

  res.json({ message: "Video deleted" });
};


export const replaceVideoFile = async (req, res) => {
  const { id } = req.params;

  if (!req.file) {
    return res.status(400).json({ message: "Video file required" });
  }

  const video = await Video.findById(id);
  if (!video) {
    return res.status(404).json({ message: "Video not found" });
  }

  // 🔥 delete old file
  const oldPath = path.join("uploads", video.filename);
  if (fs.existsSync(oldPath)) {
    fs.unlinkSync(oldPath);
  }
// 🔥 update DB with new file
  video.filename = req.file.filename;
  video.status = "processing"; // optional: re-process
  await video.save();

  res.json({
    message: "Video replaced",
    video,
  });
};