import { connectToDb, tokenGenerator } from "../../../../utils/db-cconnection";
import { NextResponse } from "next/server";
import userModel from "../../../../models/user";
import { log } from "console";

const PUT = async (req: Request, {params}) => {
  await connectToDb();
  try {
    const { id } = await params;
    const formData = await req.formData();

    const name = formData.get("first-name");
    const lastName = formData.get("last-name");
    const userName = formData.get("user-name");
    const email = formData.get("email");

    if(!name|| !lastName|| !userName|| !email) {
      return NextResponse.json(
        { message: "وروردی های نامعتبر" },
        { status: 409 },
      );
    }

    await userModel.findOneAndUpdate(
      { _id: id },
      { $set: { name, lastName, userName, email } },
    );

    const token = tokenGenerator(email.toString())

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
    log("error =====> ", error);
    return NextResponse.json({ message: "خطای سرور" }, { status: 500 });
  }
}

export { PUT }; 