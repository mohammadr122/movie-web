import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    introductionText: {
      type: String,
      required: true,
    },
    introductionImage: {
      type: String,
      required: true,
    },
    productionYear: {
      type: Number,
      required: true,
    },
    artists: [
      {
        type: mongoose.Types.ObjectId,
        required: true,
      },
    ],
  },
 
);



const movieModel =
  mongoose.models.movie || mongoose.model("movie", movieSchema);


export default movieModel;