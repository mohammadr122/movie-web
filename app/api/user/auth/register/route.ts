import { connectToDb, hashPasswordGenrator,tokenGenerator } from "../../../../../utils/db-cconnection";
import { NextResponse } from "next/server";
import userModel from "../../../../../models/user";
import { log } from "console";

const POST = async (req: Request) => {
  await connectToDb();
  try {
    const formData = await req.formData();

    const name = formData.get("name");
    const lastName = formData.get("last-name");
    const userName = formData.get("user-name");
    const email = formData.get("email");
    const password = formData.get("password");

    const findUser = await userModel.findOne({
      $or: [{ email }, { userName }],
    });

    if (findUser) {
      return NextResponse.json(
        { message: "از نام کاربری یا ایمیل دیگری استفاده کنید" },
        {
          status: 409,
        },
      );
    }

    const hashPassword = await hashPasswordGenrator(password.toString());

    const allUser = await userModel.find();

    await userModel.create({
      name,
      lastName,
      email,
      userName,
      password: hashPassword,
      role: allUser.length === 0 ? "ADMIN" : "USER",
    });

    const token = tokenGenerator(email.toString());

    const response = NextResponse.json(
      { message: "کاربر با موفقیت ایجاد شد" },
      { status: 201 },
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

    return response;
  } catch (error) {
    log(` error ===> ${error} `);
    return NextResponse.json({ message: "خطا در سرور" }, { status: 500 });
  }
}

export { POST }