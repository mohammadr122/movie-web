import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  commentBody: {
    type: String,
    required: true,
  },
  commentAuthor: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
  commentmovie: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
});

const commentModel =
  mongoose.models.comment || mongoose.model("comment", commentSchema);

export default commentModel;