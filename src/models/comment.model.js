import mongoose, { Schema } from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";
import { comment } from "postcss";

const commentSchema = new Schema(
  {
    content: {
      type: String,
      required: [true, "Comment content is required"],
      trim: true,
      minlength: [1, "Comment cannot be empty"],
      maxlength: [1000, "Comment cannot exceed 1000 characters"],
    },

    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
      required: [true, "Video reference is required"],
      index: true,
    },

    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Comment owner is required"],
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

commentSchema.index({ video: 1, createdAt: -1 });
commentSchema.plugin(mongooseAggregatePaginate)
export const Comment = mongoose.model("Comment", commentSchema);