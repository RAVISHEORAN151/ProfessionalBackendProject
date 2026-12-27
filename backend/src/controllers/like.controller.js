import mongoose, { isValidObjectId } from "mongoose";
import { Like } from "../models/like.model.js";
import { Video } from "../models/video.model.js";
import { Comment } from "../models/comment.model.js";
import { Tweet } from "../models/tweet.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const toggleVideoLike = asyncHandler(async (req, res) => {
  const { videoId } = req.params;

  if (!req.user?._id) {
    throw new ApiError(401, "User not authenticated");
  }

  if (!isValidObjectId(videoId)) {
    throw new ApiError(400, "Invalid video ID");
  }

  const video = await Video.findById(videoId);

  if (!video) {
    throw new ApiError(404, "Video not found");
  }

  const existingLike = await Like.findOne({
    likedBy: req.user._id,
    video: videoId,
  });

  if (existingLike) {
    await Like.findByIdAndDelete(existingLike._id);

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { isLiked: false },
          "Video unliked successfully"
        )
      );
  }

  try {
    await Like.create({
      likedBy: req.user._id,
      video: videoId,
    });
  } catch (error) {
    // Handles rare case: user sends two like requests at the same time
    if (error?.code === 11000) {
      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            { isLiked: true },
            "Video already liked"
          )
        );
    }

    throw error;
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, { isLiked: true }, "Video liked successfully")
    );
});

const toggleCommentLike = asyncHandler(async (req, res) => {
  const { commentId } = req.params;

  if (!req.user?._id) {
    throw new ApiError(401, "User not authenticated");
  }

  if (!isValidObjectId(commentId)) {
    throw new ApiError(400, "Invalid comment ID");
  }

  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw new ApiError(404, "Comment not found");
  }

  const existingLike = await Like.findOne({
    likedBy: req.user._id,
    comment: commentId,
  });

  if (existingLike) {
    await Like.findByIdAndDelete(existingLike._id);

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { isLiked: false },
          "Comment unliked successfully"
        )
      );
  }

  try {
    await Like.create({
      likedBy: req.user._id,
      comment: commentId,
    });
  } catch (error) {
    if (error?.code === 11000) {
      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            { isLiked: true },
            "Comment already liked"
          )
        );
    }

    throw error;
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, { isLiked: true }, "Comment liked successfully")
    );
});

const toggleTweetLike = asyncHandler(async (req, res) => {
  const { tweetId } = req.params;

  if (!req.user?._id) {
    throw new ApiError(401, "User not authenticated");
  }

  if (!isValidObjectId(tweetId)) {
    throw new ApiError(400, "Invalid tweet ID");
  }

  const tweet = await Tweet.findById(tweetId);

  if (!tweet) {
    throw new ApiError(404, "Tweet not found");
  }

  const existingLike = await Like.findOne({
    likedBy: req.user._id,
    tweet: tweetId,
  });

  if (existingLike) {
    await Like.findByIdAndDelete(existingLike._id);

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { isLiked: false },
          "Tweet unliked successfully"
        )
      );
  }

  try {
    await Like.create({
      likedBy: req.user._id,
      tweet: tweetId,
    });
  } catch (error) {
    if (error?.code === 11000) {
      return res
        .status(200)
        .json(
          new ApiResponse(
            200,
            { isLiked: true },
            "Tweet already liked"
          )
        );
    }

    throw error;
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, { isLiked: true }, "Tweet liked successfully")
    );
});

const getLikedVideos = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;

  if (!req.user?._id) {
    throw new ApiError(401, "User not authenticated");
  }

  const likedVideosAggregate = Like.aggregate([
    {
      $match: {
        likedBy: new mongoose.Types.ObjectId(req.user._id),
        video: { $ne: null },
      },
    },
    {
      $sort: {
        createdAt: -1,
      },
    },
    {
      $lookup: {
        from: "videos",
        localField: "video",
        foreignField: "_id",
        as: "likedVideo",
        pipeline: [
          {
            $match: {
              isPublished: true,
            },
          },
          {
            $lookup: {
              from: "users",
              localField: "owner",
              foreignField: "_id",
              as: "owner",
              pipeline: [{ $project: { fullName: 1, username: 1, avatar: 1 } }],
            },
          },
          { $addFields: { owner: { $first: "$owner" } } },
          {
            $project: {
              videoFile: 1,
              thumbnail: 1,
              title: 1,
              description: 1,
              duration: 1,
              views: 1,
              owner: 1,
              createdAt: 1,
            },
          },
        ],
      },
    },
    {
      $match: {
        likedVideo: { $ne: [] }, // remove the video that are empty array
      },
    },
    {
      $addFields: {
        likedVideo: {
          $first: "$likedVideo",
        },
      },
    },
  ]);

  const options = {
    page: parseInt(page, 10),
    limit: parseInt(limit, 10),
    customLabels: {
      totalDocs: "totalLikedVideos",
      docs: "likedVideos",
    },
  };

  const result = await Like.aggregatePaginate(
    likedVideosAggregate,
    options
  );

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        result,
        "Liked videos fetched successfully"
      )
    );
});

export {
  toggleVideoLike,
  toggleCommentLike,
  toggleTweetLike,
  getLikedVideos,
};