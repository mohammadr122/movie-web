import { NextResponse } from "next/server";
import { connectToDb } from "../../../utils/db-cconnection";
import userModel from "../../../models/user";
import { log } from "console";

const PUT = async (req: Request) => {
  await connectToDb();
  try {
    const formData = await req.formData();

    log(formData);

    const image = formData.get("profile-image");
    const userId = formData.get("userId");

    if (!image || !userId) {
      return NextResponse.json(
        { message: "ورودی های نامعتبر" },
        { status: 500 },
      );
    }

    if (typeof image === "string") {
        await userModel.findOneAndUpdate({_id: userId}, {
            $set: {avatar: image}
        })
    } else {
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const baseStringImage = buffer.toString("base64");
      const type = image.type;
      const finallImage = `data:${type};base64,${baseStringImage}`;

      await userModel.findOneAndUpdate(
        { _id: userId },
        {
          $set: { avatar: finallImage },
        },
      );
    }

    return NextResponse.json({ message: "پروفایل شما با موفقیت یروز شد" });
  } catch (error) {
    log("error =====> ", error);
    return NextResponse.json({ message: "خطای سرور" }, { status: 500 });
  }
}

export { PUT }