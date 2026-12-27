import mongoose from "mongoose"
import {Comment} from "../models/comment.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"
import { Video } from "../models/video.model.js"

const getVideoComments = asyncHandler(async (req,res) => {
    const {videoId} = req.params
    const {page = 1, limit = 10} = req.query

    if(!mongoose.Types.ObjectId.isValid(videoId)){
        throw new ApiError(400, "Invalid video ID");
    }

    // get all comments for a video

    const video = await Video.findById(videoId);

    if(!video){
        throw new ApiError(404, "video not found");
    }

    const commentAggregate =  Comment.aggregate([
        {
            $match: {
                video: new mongoose.Types.ObjectId(videoId), 
            },
        }, 
        { // in descending order last come first appear
            $sort: {
                createdAt: -1,
            }
        },
        {
           $lookup: {
            from: "users",
            localField: "owner",
            foreignField: "_id",
            as: "owner",
            pipeline: [
                {
                    $project: {
                    fullName: 1,
                    username: 1,
                    avatar: 1,
                }
            }
            ]
           }
        },
        {
            $addFields: {
            owner: {
                $first: "$owner"
            }
        }
        }
    ]);

    const options = {
        page: parseInt(page,10),
        limit: parseInt(limit,10),
        customLabels: {
            totalDocs: "totalComments",
            docs: "comments",
        },
    };

    const result = await Comment.aggregatePaginate(commentAggregate, options);

    return res
    .status(200)
    .json(
        new ApiResponse(
            200,
            result,
            "Video comments fetched successfully"
        )
    );

});

const addComment = asyncHandler(async (req, res) => {
    // TODO: add a comment to a video
    const { content } = req.body
    const { videoId } = req.params

    if(!content || !content.trim()){
        throw new ApiError(400, "Comment content is required");
    }

    if(!mongoose.Types.ObjectId.isValid(videoId)){
        throw new ApiError(400, "Invalid video Id")
    }

    if (!req.user?._id) {
    throw new ApiError(401, "You must be logged in to add a comment");
    }

    const video = await Video.findById(videoId);

    if(!video){
        throw new ApiError(404, "video not found")
    }

    

    const createdComment = await Comment.create({
        content: content.trim(),
        video: video._id,
        owner: req.user?._id,
    }
    );

    return res
    .status(201)
    .json(
        new ApiResponse(
            201,
            createdComment,
            "Comment added successfully"
        )
    )

})

const updateComment = asyncHandler(async (req, res) => {
    const { commentId } = req.params
    const { updatedContent } = req.body

    if (!updatedContent?.trim()) {
        throw new ApiError(400, "Content is required")
    }

    const comment = await Comment.findOneAndUpdate(
        { _id: commentId, owner: req.user._id },
        { $set: { content: updatedContent.trim() } },
        { new: true, runValidators: true }
    )
    if (!comment) throw new ApiError(404, "Comment not found")

    return res.status(200).json(new ApiResponse(200, comment, "Comment updated"))
})

const deleteComment = asyncHandler(async (req, res) => {
    const { commentId } = req.params

    const comment = await Comment.findOneAndDelete({ _id: commentId, owner: req.user._id })
    if (!comment) throw new ApiError(404, "Comment not found")

    return res.status(200).json(new ApiResponse(200, null, "Comment deleted"))
})

export {getVideoComments, addComment, updateComment, deleteComment};