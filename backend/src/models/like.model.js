
import mongoose, { Schema } from "mongoose";
import aggregatePaginate from "mongoose-aggregate-paginate-v2";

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

// Enable aggregate pagination
likeSchema.plugin(aggregatePaginate);

export const Like = mongoose.model("Like", likeSchema);
