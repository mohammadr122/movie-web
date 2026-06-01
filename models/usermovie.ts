import mongoose from "mongoose";

const userMovieSchema = new mongoose.Schema({
  movie: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
  user: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
});

const userMovieModel =  mongoose.models.userMovie||mongoose.model("userMovie", userMovieSchema)

export default userMovieModel