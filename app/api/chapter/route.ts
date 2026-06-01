import { connectToDb } from "../../../utils/db-cconnection";
import chapterModel from "../../../models/chapter";
import { NextResponse } from "next/server";
import { log } from "console";
import movieModel from "../../../models/movie";

const POST = async (req: Request) => {
  await connectToDb();
  try {
    const formData = await req.formData()

    const chapterName = formData.get("chapter-name")
    const chapterfile = formData.get("chapter-file")
    
    if(!chapterName || !chapterfile ) {
      return NextResponse.json(
        { message: "ورودی های نامعتبر" },
        { status: 400 },
      ); 
    }

    const movieInfo = await movieModel.findOne({title: chapterName} as any)

    if(!movieInfo){
      return NextResponse.json(
        { message: "فیلمی با این نام یافت نشد" },
        { status: 409 },
      );
    }

    await chapterModel.create({
      movie: movieInfo?._id,
      file: chapterfile
    })

    return NextResponse.json("ok")
  } catch (error) {
    log(` error ====> ${error} `)
    return NextResponse.json({message: "خطای سرور"}, {status: 500})
  }
}

export { POST }