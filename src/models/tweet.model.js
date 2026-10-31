import mongoose, { Schema } from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2"; 
const tweetSchema = new Schema(
  {
    content: {
      type: String,
      required: [true, "Tweet content is required"],
      trim: true,
      minlength: [1, "Tweet cannot be empty"],
      maxlength: [280, "Tweet cannot exceed 280 characters"],
    },

    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Tweet owner is required"],
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

tweetSchema.index({ owner: 1, createdAt: -1 });
tweetSchema.plugin(mongooseAggregatePaginate)
export const Tweet = mongoose.model("Tweet", tweetSchema);