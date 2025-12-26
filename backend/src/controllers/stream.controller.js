import fs from "fs";
import path from "path";
import Video from "../models/Video.js";

export const streamVideo = async (req, res) => {
  const video = await Video.findById(req.params.id);
  if (!video) return res.sendStatus(404);

  const videoPath = path.resolve("uploads", video.filename);
  const videoSize = fs.statSync(videoPath).size;
  const range = req.headers.range;

  if (range) {
    const start = Number(range.replace(/\D/g, ""));
    const end = Math.min(start + 10 ** 6, videoSize - 1);

    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${videoSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": end - start + 1,
      "Content-Type": "video/mp4",
    });

    fs.createReadStream(videoPath, { start, end }).pipe(res);
  } else {
    res.writeHead(200, {
      "Content-Length": videoSize,
      "Content-Type": "video/mp4",
    });

    fs.createReadStream(videoPath).pipe(res);
  }
};
