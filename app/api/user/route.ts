import { NextResponse } from "next/server";
import { connectToDb } from "../../../utils/db-cconnection";
import userModel from "../../../models/user";
import { log } from "console";

const GET = async () => {
  await connectToDb();
  try {
    const allusers = await userModel.find();
    return NextResponse.json(allusers);
  } catch (error) {
    log("error =====>", error);
    return NextResponse.json({ message: "خطای سرور" }, { status: 500 });
  }
}

export { GET }