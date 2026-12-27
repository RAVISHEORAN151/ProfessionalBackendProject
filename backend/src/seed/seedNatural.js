import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "../db/index.js";
import { User } from "../models/user.model.js";
import { Video } from "../models/video.model.js";
import { Tweet } from "../models/tweet.model.js";
import { Playlist } from "../models/playlists.model.js";
import { Subscription } from "../models/subscription.model.js";
import { Comment } from "../models/comment.model.js";
import { Like } from "../models/like.model.js";

dotenv.config({ path: "./.env" });

const DAY = 24 * 60 * 60 * 1000;
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const shuffle = (list) =>
  list
    .map((item) => [Math.random(), item])
    .sort((a, b) => a[0] - b[0])
    .map(([, item]) => item);
const some = (list, min, max) => shuffle(list).slice(0, rand(min, max));
const between = (date) =>
  new Date(date.getTime() + Math.random() * (Date.now() - date.getTime()));
const stamp = (doc, date) => ({ ...doc, createdAt: date, updatedAt: date });

const commentTexts = [
  "This cleared up something I'd been stuck on for days.",
  "Loved the pacing, not too fast at all.",
  "Could you share the resources you used?",
  "I tried this today and it worked on the second attempt 😄",
  "Underrated channel, honestly.",
  "The part in the middle was the most useful for me.",
  "Watching this again before my exam.",
  "Nice one! Waiting for the next upload.",
  "Audio could be a bit louder, but great content.",
  "I never thought about it that way.",
  "Saved to my playlist.",
  "How long did it take you to learn this?",
  "Short, clear and to the point 👏",
  "Came for one tip, stayed for the whole video.",
  "Can you do a beginner version too?",
];

const tweetTexts = [
  "Editing took longer than recording again 😅",
  "What should my next video be about?",
  "Small progress today, but progress.",
  "Thank you for all the kind comments this week!",
  "Coffee first, then code.",
  "New upload is almost ready.",
  "Weekend plan: learn something completely new.",
  "Re-recorded the intro four times. Worth it?",
  "Reading your suggestions right now 👀",
  "Taking a short break. Back soon with more.",
  "That moment when it finally works. 🎉",
  "Behind every short video is a very long draft.",
];

const playlistNames = [
  "Watch Later", "Favourites", "Weekend Watching", "To Practise", "Inspiration",
  "Late Night Picks", "Must Rewatch", "Learning Queue", "Chill Mix", "Top Finds",
];

const run = async () => {
  try {
    if (!process.argv.includes("--reset")) {
      throw new Error("This replaces test data. Run again with --reset to confirm.");
    }

    await connectDB();

    const users = await User.find({ email: /@videotube\.local$/ });
    const ids = users.map((u) => u._id);
    const videos = await Video.find({ owner: { $in: ids } });
    if (!users.length || !videos.length) throw new Error("Run npm run seed first.");

    // Remove old test interactions (seeded accounts only)
    await Comment.deleteMany({ owner: { $in: ids } });
    await Like.deleteMany({ likedBy: { $in: ids } });
    await Subscription.deleteMany({ subscriber: { $in: ids }, channel: { $in: ids } });
    await Playlist.deleteMany({
      owner: { $in: ids },
      name: { $in: ["My Uploads", ...playlistNames] },
    });
    await Tweet.deleteMany({
      owner: { $in: ids },
      content: { $in: ["Thanks for watching my channel!", ...tweetTexts] },
    });

    const comments = [];
    const likes = [];
    const tweets = [];
    const playlists = [];
    const subscriptions = [];
    const like = (target, likedBy, after) =>
      likes.push(stamp({ ...target, likedBy }, between(after)));

    // Videos: upload dates spread over 8 months, varied views
    for (const video of videos) {
      const uploaded = new Date(Date.now() - rand(3, 240) * DAY);
      await Video.collection.updateOne(
        { _id: video._id },
        { $set: { createdAt: uploaded, views: rand(120, 4000) * rand(1, 25) } }
      );

      const others = ids.filter((id) => !id.equals(video.owner));

      for (const fan of some(others, 1, others.length)) {
        like({ video: video._id }, fan, uploaded);
      }

      for (const [i, fan] of some(others, 0, 7).entries()) {
        const _id = new mongoose.Types.ObjectId();
        const date = between(uploaded);
        const content = commentTexts[(rand(0, 14) + i) % commentTexts.length];
        comments.push(stamp({ _id, content, video: video._id, owner: fan }, date));
        for (const liker of some(others, 0, 4)) like({ comment: _id }, liker, date);
      }
    }

    for (const user of users) {
      const others = ids.filter((id) => !id.equals(user._id));
      const theirs = videos.filter((v) => !v.owner.equals(user._id));
      const joined = new Date(Date.now() - rand(100, 300) * DAY);

      for (const fan of some(others, 2, others.length)) {
        subscriptions.push(
          stamp({ subscriber: fan, channel: user._id }, between(joined))
        );
      }

      for (const content of some(tweetTexts, 1, 5)) {
        const _id = new mongoose.Types.ObjectId();
        const date = between(joined);
        tweets.push(stamp({ _id, content, owner: user._id }, date));
        for (const fan of some(others, 0, 9)) like({ tweet: _id }, fan, date);
      }

      for (const name of some(playlistNames, 1, 4)) {
        const list = some(theirs, 2, 9).map((v) => v._id);
        playlists.push(
          stamp(
            { name, description: "", videos: list, owner: user._id },
            between(joined)
          )
        );
      }

      await User.updateOne(
        { _id: user._id },
        { $set: { watchHistory: some(theirs, 4, 20).map((v) => v._id) } }
      );
    }

    // Insert directly so the past dates are kept
    await Comment.collection.insertMany(comments);
    await Like.collection.insertMany(likes);
    await Tweet.collection.insertMany(tweets);
    await Playlist.collection.insertMany(playlists);
    await Subscription.collection.insertMany(subscriptions);

    console.log({
      comments: comments.length,
      likes: likes.length,
      tweets: tweets.length,
      playlists: playlists.length,
      subscriptions: subscriptions.length,
    });
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

await run();