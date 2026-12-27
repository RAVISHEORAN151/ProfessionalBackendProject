
import mongoose, { Schema } from "mongoose";
import aggregatePaginate from "mongoose-aggregate-paginate-v2";

const playlistSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Playlist name is required"],
      trim: true,
      minlength: [1, "Playlist name cannot be empty"],
      maxlength: [100, "Playlist name cannot exceed 100 characters"],
    },

    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
      default: "",
    },

    videos: [
      {
        type: Schema.Types.ObjectId,
        ref: "Video",
      },
    ],

    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Playlist owner is required"],
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Add aggregate pagination support
playlistSchema.plugin(aggregatePaginate);

// Indexes
playlistSchema.index({ owner: 1, name: 1 });
playlistSchema.index({ owner: 1, createdAt: -1 });

export const Playlist = mongoose.model("Playlist", playlistSchema);
