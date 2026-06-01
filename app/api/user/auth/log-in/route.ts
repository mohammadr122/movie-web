import { NextResponse } from "next/server";
import { connectToDb, tokenGenerator, checkPassword } from "../../../../../utils/db-cconnection";
import userModel from "../../../../../models/user";
import { log } from "console";

const POST = async (req: Request) => {
  await connectToDb();
  try {
    const formData = await req.formData();

    const userName = formData.get("user-name");
    const password = formData.get("password");

    if( !userName || !password) {
      return NextResponse.json(
        { message: "ورودی های نامعتبر" },
        { status: 409 },
      );
    }

    const findUser = await userModel.findOne({ userName });

    if(!findUser) {
      return NextResponse.json(
        {
          message:
            "کاربری با این اطلاعات یافت نشداز نام کاربری دیگری استفاده کنید",
        },
        { status: 404 },
      );
    }

    const isValidPassWord = await checkPassword(password.toString(), findUser.password);
    
    if(!isValidPassWord) {
      return NextResponse.json(
        { message: "کلمه عبور اشتباه" },
        { status: 401 },
      );
    }

    const token: string = tokenGenerator(findUser.email)

    const response = NextResponse.json(
      { message: "شما با موفقیت لاگین کردید" },
      { status: 200 },
    );

    response.cookies.set({
      name: "authToken",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
    
    return response

  } catch (error) {
    log("error ===> ", error);
    return NextResponse.json({ message: "خطای سرور" }, { status: 500 });
  }
}

export { POST }