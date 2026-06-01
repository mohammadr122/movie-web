import { connectToDb } from "../../../../utils/db-cconnection";
import movieModel from "../../../../models/movie";
import commentModel from "../../../../models/comment";
import { NextResponse } from "next/server";
import { log } from "console";
import mongoose ,{ isValidObjectId } from "mongoose";

const GET = async (req: Request, { params }) => {
  await connectToDb();
  try {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return NextResponse.json({ message: "شناسه نامعتبر" }, { status: 409 });
    }

    const findMovie = await movieModel.aggregate([
      {
        $match: {
          _id: new mongoose.Types.ObjectId(id),
        },
      },
      {
        $lookup: {
          from: "chapters",
          localField: "_id",
          foreignField: "movie",
          as: "chapters",
        },
      },
      {
        $lookup: {
          from: "artists",
          localField: "artists",
          foreignField: "_id",
          as: "artists",
        },
      }
    ]);
  

    if (findMovie.length === 0) {
      return NextResponse.json(
        { message: "فیلمی با این شناسه یافت نشد" },
        { status: 404 },
      );
      
    }

    const movieWithChapters = findMovie[0];

    const comments = await commentModel.aggregate([
      {
        $match: {
          commentmovie: new mongoose.Types.ObjectId(id),
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "commentAuthor",
          foreignField: "_id",
          as: "commentAuthor"
        }
      }
    ]);

    movieWithChapters.comments= comments

    return NextResponse.json(movieWithChapters);
    
  } catch (error) {
    log("error ====> ", error);
    return NextResponse.json({ message: "خطای سرور" }, { status: 500 });
  }
}


export { GET };