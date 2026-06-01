import { NextResponse } from "next/server";
import { connectToDb , tokenInfoChecker } from "../../../../../utils/db-cconnection";
import userModel from "../../../../../models/user";
import { log } from "console";
import { cookies } from "next/headers";
import userMovieModel from "../../../../../models/usermovie";

const GET = async (req: Request) => {
  await connectToDb();
  try {
    const cookieStor = await cookies();
    const token: string = cookieStor.get("authToken")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "توکنی وجود ندارد" },
        { status: 401 },
      );
    }

    type tokenInfoType = {
      email: string;
      iat: number;
    };

    const tokenInfo: tokenInfoType = tokenInfoChecker(token);

    if (!tokenInfo.email) {
      return NextResponse.json({ message: "توکن نامعتبر" }, { status: 403 });
    }

    const userInfo = await userModel.findOne({email: tokenInfo.email}).lean()
    
    if (!userInfo) {
      return NextResponse.json(
        { message: "کاربری با این اطلاعات یافت نشد" },
        { status: 403 },
      );
    }

    const userMovieList = await userMovieModel.aggregate([
      {
        $match: {
          user: userInfo._id,
        },
      },
      {
        $lookup: {
          from: "movies",
          localField: "movie",
          foreignField: "_id",
          as: "movie",
        },
      },
    ]);

    
    userInfo.movies = userMovieList
    log("user ====> ", userInfo.movies)
    
    return NextResponse.json(userInfo);
  } catch (error) {
    log(error);
    return NextResponse.json({ message: "خطای سرور" }, { status: 500 });
  }
}

export { GET }