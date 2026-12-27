import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../db/index.js";
import { Video } from "../models/video.model.js";

dotenv.config({ path: "./.env" });
await connectDB();

const videos = await Video.find({ videoFile: /gtv-videos-bucket/ });

for (const video of videos) {
  const query = video.videoFile.split("?")[1] || video._id;
  await Video.updateOne(
    { _id: video._id },
    { videoFile: `https://www.w3schools.com/html/mov_bbb.mp4?${query}` }
  );
}

console.log(`Updated ${videos.length} videos`);
await mongoose.disconnect();