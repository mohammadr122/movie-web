import mongoose from "mongoose";

const chapterSchema = new mongoose.Schema({
  movie: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
  file: {
    type: String,
    required: true
  },
});

const chapterModel =
  mongoose.models.chapter || mongoose.model("chapter", chapterSchema);

export default chapterModel