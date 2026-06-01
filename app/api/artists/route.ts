import artistModel from "../../../models/artist";
import { NextResponse } from "next/server";
import { connectToDb } from "../../../utils/db-cconnection";
import { log } from "console";

const POST = async (req: Request) => {
  await connectToDb();
  try {
    const formData = await req.formData()
    console.log("form data ===> ",formData);
    
    const artistLifeStory = formData.get("artist-life-story")
    const baseImage: File | string = formData.get("artist-avatar")
    const artistName = formData.get("artist-name")

    log( `artist life story ${artistLifeStory} and  artist image ${baseImage} and artist name ${artistName}` )

    if(!artistName || !artistLifeStory){
        return NextResponse.json({message: "ورودی های نامعتبر"})
    }

    if (typeof baseImage === "string") {
      if (!baseImage) {
        const findartist = await artistModel.findOne({
          name: artistName,
        } as any);

        if (findartist) {
          return NextResponse.json(
            { message: "این بازیگر قبلا ایجاد شده" },
            { status: 422 },
          );
        }

        await artistModel.create({
          name: artistName,
          lifeStory: artistLifeStory,
        });
      } else {
        const findartist = await artistModel.findOne({
          name: artistName,
        } as any);

        if (findartist) {
          return NextResponse.json(
            { message: "این بازیگر قبلا ایجاد شده" },
            { status: 422 },
          );
        }

        await artistModel.create({
          name: artistName,
          lifeStory: artistLifeStory,
          artisAvatar: baseImage,
        });
      }
    } else{
      if (!baseImage.name) {
        const findartist = await artistModel.findOne({
          name: artistName,
        } as any);

        if (findartist) {
          return NextResponse.json(
            { message: "این بازیگر قبلا ایجاد شده" },
            { status: 422 },
          );
        }

        await artistModel.create({
          name: artistName,
          lifeStory: artistLifeStory,
        });
      } else {
        const findartist = await artistModel.findOne({
          name: artistName,
        } as any);

        if (findartist) {
          return NextResponse.json(
            { message: "این بازیگر قبلا ایجاد شده" },
            { status: 422 },
          );
        }

        const bytes = await baseImage.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const imageString = buffer.toString("base64");
        const type = baseImage.type;
        const finalImage = `data:${type};base64,${imageString}`;

        await artistModel.create({
          name: artistName,
          lifeStory: artistLifeStory,
          artisAvatar: finalImage,
        });
      }
    }
    
    return NextResponse.json(
      { message: "بازیگر با موفیقت ساخته شد" },
      { status: 201 },
    );
  } catch (error) {
    console.log("error ===> ", error)
    return NextResponse.json({ message: "خطای سرور" }, { status: 500 });
  }
}

const GET = async (req: Request) => {
  await connectToDb();
  try {
    const allArtist = await artistModel.find();
    return NextResponse.json(allArtist);
  } catch (error) {
    return NextResponse.json({ message: "خطای سرور" }, { status: 500 });
  }
}

export { POST, GET };