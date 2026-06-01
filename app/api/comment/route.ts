import commentModel from "../../../models/comment";
import { NextResponse } from "next/server";
import { connectToDb } from "../../../utils/db-cconnection";
import { log } from "console";
import mongoose from "mongoose";


const commentSchema = new mongoose.Schema({
  commentBody: {
    type: String,
    required: true,
  },
  commentAuthor: {
    type: mongoose.Types.ObjectId,
    ref:"user",
    required: true,
  },
  commentmovie: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
});


const POST = async (req: Request) =>  {
  await connectToDb();
  try {
    const formData = await req.formData();
    log("form data ====> ", formData);
    const commentBody = formData.get("comment-body")
    const userId = formData.get("userId")
    const movieId = formData.get("movieId")

    if(!commentBody|| !userId|| !movieId) {
      return NextResponse.json(
        {
          message: "ورودی های نامعتبر",
        },
        { status: 409 },
      );
    }

    commentModel.create({
      commentBody: commentBody,
      commentAuthor: userId,
      commentmovie: movieId,
    });

    return NextResponse.json({message: "نطر شما با موفقیت ثبت گردید"});
  } catch (error) {
    log("error ====>", error);
    return NextResponse.json({ message: "خطای سرور" }, { status: 500 });
  }
}

const GET = async () => {
  await connectToDb()
  try {
    const allComment = await commentModel.aggregate([
      {
        $lookup: {
          from: "users",
          localField: "commentAuthor",
          foreignField: "_id",
          as: "commentAuthor",
        },
      },
    ]);
    return NextResponse.json(allComment)
  } catch (error) {
    log("error ====>", error)
    return NextResponse.json({message: "خطای سرور"}, {status: 500})
  }
}

export { POST, GET }