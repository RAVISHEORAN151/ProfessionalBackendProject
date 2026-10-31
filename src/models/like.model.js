import mongoose, { Schema } from "mongoose";
const likeSchema = new Schema(
  {
    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
      index: true,
    },

    comment: {
      type: Schema.Types.ObjectId,
      ref: "Comment",
      index: true,
    },

    tweet: {
      type: Schema.Types.ObjectId,
      ref: "Tweet",
      index: true,
    },

    likedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Liked by user is required"],
      index: true,
    },
  },
  {
    timestamps: true,
  }
);


export const Like = mongoose.model("Like", likeSchema);