import { connectToDb } from "../../../utils/db-cconnection";
import userMovieModel from "../../../models/usermovie";
import { NextResponse } from "next/server";
import { log } from "console";

const POST = async (req: Request) => {
  await connectToDb();
  try {
    const body = await req.json();

    const { userId, movieId } = body;
    log("boodyyy  ======> ", userId, movieId);

    const findMovie = await userMovieModel.findOne({
      $and: [{ movie: movieId }, { user: userId }],
    });

    if (findMovie) {
      return NextResponse.json(
        { message: "این فیلم برای این کاربر وجود داشته" },
        { status: 409 },
      );
    }

    await userMovieModel.create({
      user: userId,
      movie: movieId,
    });

    return NextResponse.json(
      { message: "فیلم به موفقیت به تاریچه ی تماشای این کاربر افزوده شد" },
      { status: 201 },
    );
  } catch (error) {
    log("error", error);
    return NextResponse.json({ message: "خطای سرور" }, { status: 500 });
  }
}

export { POST }