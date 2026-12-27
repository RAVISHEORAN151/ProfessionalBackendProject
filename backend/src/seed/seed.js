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

import {
  seedUsers,
  seedVideos,
  seedTweets,
  seedPlaylists,
  seedSubscriptions,
  seedComments,
  seedLikes,
} from "./seedDataExtra.js";

dotenv.config({ path: "./.env" });

const seedDatabase = async () => {
  try {
    // 1. Connect to MongoDB
    await connectDB();

    console.log("Starting VideoTube database seeding...");

    // 2. Create or find users
    const users = {};

    for (const userData of seedUsers) {
      let user = await User.findOne({
        username: userData.username,
      });

      if (!user) {
        const emailUser = await User.findOne({
          email: userData.email,
        });

        if (emailUser) {
          throw new Error(
            `Email ${userData.email} already belongs to another user.`
          );
        }

        user = await User.create(userData);
        console.log(`Created user: ${user.username}`);
      }

      users[userData.username] = user;
    }

    // 3. Create or find videos
    const videos = {};

    for (let i = 0; i < seedVideos.length; i++) {
      const videoData = seedVideos[i];

      let video = await Video.findOne({
        videoFile: videoData.videoFile,
      });

      if (!video) {
        // New videos name their owner. Original ones rotate among the first 5 users.
        const ownerUsername =
          videoData.ownerUsername || seedUsers[i % 5].username;

        video = await Video.create({
          ...videoData,
          owner: users[ownerUsername]._id,
          isPublished: true,
        });

        console.log(`Created video: ${video.title}`);
      }

      videos[videoData.title] = video;
    }

    // 4. Create or find tweets
    for (const tweetData of seedTweets) {
      const owner = users[tweetData.ownerUsername];

      const existingTweet = await Tweet.findOne({
        content: tweetData.content,
        owner: owner._id,
      });

      if (!existingTweet) {
        await Tweet.create({
          content: tweetData.content,
          owner: owner._id,
        });
      }
    }

    console.log("Tweets processed.");

    // 5. Create or find playlists
    for (let i = 0; i < seedPlaylists.length; i++) {
      const playlistData = seedPlaylists[i];
      const owner = users[playlistData.ownerUsername];

      const existingPlaylist = await Playlist.findOne({
        name: playlistData.name,
        owner: owner._id,
      });

      if (!existingPlaylist) {
        // New creators get their own videos. Original playlists keep groups of 4.
        const ownVideos = seedVideos.filter(
          (v) => v.ownerUsername === playlistData.ownerUsername
        );

        const chosen = ownVideos.length
          ? ownVideos
          : seedVideos.slice(i * 4, i * 4 + 4);

        const playlistVideos = chosen.map((v) => videos[v.title]._id);

        await Playlist.create({
          name: playlistData.name,
          description: playlistData.description,
          owner: owner._id,
          videos: playlistVideos,
        });
      }
    }

    console.log("Playlists processed.");

    // 6. Create or find subscriptions
    for (const subscriptionData of seedSubscriptions) {
      const subscriber = users[subscriptionData.subscriberUsername];
      const channel = users[subscriptionData.channelUsername];

      const existingSubscription = await Subscription.findOne({
        subscriber: subscriber._id,
        channel: channel._id,
      });

      if (!existingSubscription) {
        await Subscription.create({
          subscriber: subscriber._id,
          channel: channel._id,
        });
      }
    }

    console.log("Subscriptions processed.");

    // 7. Create or find comments
    const comments = {};

    for (const commentData of seedComments) {
      const owner = users[commentData.ownerUsername];
      const video = videos[commentData.videoTitle];

      if (!video) {
        throw new Error(`Video not found: ${commentData.videoTitle}`);
      }

      let comment = await Comment.findOne({
        content: commentData.content,
        video: video._id,
        owner: owner._id,
      });

      if (!comment) {
        comment = await Comment.create({
          content: commentData.content,
          video: video._id,
          owner: owner._id,
        });
      }

      comments[commentData.content] = comment;
    }

    console.log("Comments processed.");

    // 8. Create or find likes
    for (const likeData of seedLikes) {
      const likedBy = users[likeData.likedByUsername];

      let target = {};

      if (likeData.type === "video") {
        const video = videos[likeData.videoTitle];

        if (!video) {
          throw new Error(`Video not found: ${likeData.videoTitle}`);
        }

        target = { video: video._id };
      } else if (likeData.type === "comment") {
        const comment = comments[likeData.commentContent];

        if (!comment) {
          throw new Error(
            `Comment not found: ${likeData.commentContent}`
          );
        }

        target = { comment: comment._id };
      } else if (likeData.type === "tweet") {
        const tweet = await Tweet.findOne({
          content: likeData.tweetContent,
        });

        if (!tweet) {
          throw new Error(
            `Tweet not found: ${likeData.tweetContent}`
          );
        }

        target = { tweet: tweet._id };
      } else {
        throw new Error(`Unknown like type: ${likeData.type}`);
      }

      const existingLike = await Like.findOne({
        ...target,
        likedBy: likedBy._id,
      });

      if (!existingLike) {
        await Like.create({
          ...target,
          likedBy: likedBy._id,
        });
      }
    }

    console.log("Likes processed.");

    console.log("\nVideoTube database seeding completed!");
  } catch (error) {
    console.error("\nSeeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed.");
  }
};

await seedDatabase();