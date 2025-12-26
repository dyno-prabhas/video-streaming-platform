import ffmpeg from "fluent-ffmpeg";
import Video from "../models/Video.js";
import path from "path";

const processVideo = async (videoId, filePath, io) => {

  const absolutePath = path.resolve(filePath);

  let progress = 0;
  const interval = setInterval(() => {
    progress += 20;
    if (progress <= 90){
      io.to(videoId.toString()).emit("video-progress", {
        videoId,
        progress,
      })
    }
  }, 500);

  

  
  ffmpeg.ffprobe(absolutePath, async (err, metadata) => {

    clearInterval(interval);

    if (err) {
      
      io.emit("video-progress", { videoId, progress: 100 });
      await Video.findByIdAndUpdate(videoId, {
        status: "ready",
        sensitivity: "flagged",
      })

      return;
    }

    const duration = metadata.format.duration;
    const sensitivity = duration > 60 ? "flagged" : "safe";

    await Video.findByIdAndUpdate(videoId, {
      status: "ready",
      sensitivity,
    });
    
    io.to(videoId.toString()).emit("video-progress", {
        videoId,
        progress: 100,
      })
  });
};

export default processVideo;
