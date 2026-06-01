import { NextResponse } from "next/server";
import { tokenGenerator } from "../../../../../utils/db-cconnection"
import { log } from "console";

const POST = async () => {
  try {
    const token = tokenGenerator("example@gmail.com");

    const response = NextResponse.json("کاربر با موفقیت از حساب خود خارج شد");

    response.cookies.set({
      name: "authToken",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 0,
      path: "/",
    });

    return response
  } catch (error) {
    log("error ====>", error)
    return NextResponse.json({message: "خطای سرور"}, {status:500})
  }
}

export { POST }