import { NextResponse } from "next/server";
import { connectToDb } from "../../../../utils/db-cconnection";
import artistModel from "../../../../models/artist";
import { log } from "console";
import mongoose,{ isValidObjectId } from "mongoose";

const GET = async (req: Request , {params}) => {
  await connectToDb();
  try {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return NextResponse.json({ message: "شناسه ی نامعتبر" }, { status: 404 });
    }

    const findArtist = await artistModel.aggregate([
      {
        $match: {
          _id: new mongoose.Types.ObjectId(id)
        }
      },
      {
        $lookup:{
          from: "movies",
          localField: "_id",
          foreignField: "artists",
          as: "movies"
        }
      }
    ])

    if (!findArtist || findArtist.length === 0) {
      return NextResponse.json(
        { message: "کاربر ی با این شناسه یافت نشد" },
        { status: 404 },
      );
    }

    return NextResponse.json(findArtist);
  } catch (error) {
    log("error ===>", error);
    return NextResponse.json({ message: "خطای سرور" }, { status: 500 });
  }
}

export { GET };