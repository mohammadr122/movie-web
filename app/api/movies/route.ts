import { connectToDb } from "../../../utils/db-cconnection";
import movieModel from "../../../models/movie";
import { NextResponse } from "next/server";
import { log } from "console";
import artistModel from "../../../models/artist";

const POST = async (req: Request) => {
  await connectToDb();
  try {
    const formData = await req.formData();

    const movieName = formData.get("movie-name");
    const movieArtists = formData.get("movie-actors");
    const movieProductionYear = formData.get("movie-production-year");
    const baseMovieImage = formData.get("movie-image");
    const textmovieIntroduction = formData.get("movie-text-introduction");

    if (
      !movieName ||
      !movieArtists ||
      !movieProductionYear ||
      !textmovieIntroduction
    ) {
      return NextResponse.json(
        { message: "ورودی های نامعتبر" },
        { status: 422 },
      );
    }

    if (typeof baseMovieImage === "string") {
      if (!baseMovieImage) {
        return NextResponse.json(
          { message: "از یک عکس برای ایجاد فیلم استفاده کنید" },
          { status: 422 },
        );
      }

      const findMovie = await movieModel.findOne({ title: movieName } as any);

      if (findMovie) {
        return NextResponse.json(
          { message: "این فیلم فبلا ساخته شده" },
          { status: 409 },
        );
      }

      const stringArtists: string = movieArtists.toString();
      const arrayArtists: string[] = stringArtists.split(",");

      const findArtistInServer = await Promise.all(
        arrayArtists.map(async (artist: string) => {
          const findArtist = await artistModel.findOne({
            name: artist.trim(),
          } as any);
          return findArtist
        }),
      );

      const artistsId = findArtistInServer.map(artist => {
        return artist?._id
      })

      await movieModel.create({
        title: movieName,
        introductionText: textmovieIntroduction,
        introductionImage: baseMovieImage,
        productionYear: movieProductionYear,
        artists: artistsId
      });
    
    } else {

      if (!baseMovieImage.name) {
        return NextResponse.json(
          { message: "از یک عکس برای ایجاد فیلم استفاده کنید" },
          { status: 422 },
        );
      }

      const findMovie = await movieModel.findOne({ title: movieName } as any);

      if (findMovie) {
        return NextResponse.json(
          { message: "این فیلم فبلا ساخته شده" },
          { status: 409 },
        );
      }

      const stringArtists: string = movieArtists.toString();
      const arrayArtists: string[] = stringArtists.split(",");

      const findArtistInServer = await Promise.all(
        arrayArtists.map(async (artist: string) => {
          const findArtist = await artistModel.findOne({
            name: artist.trim(),
          } as any);
          return findArtist
        }),
      );

      const artistsId = findArtistInServer.map(artist => {
        return artist?._id
      })

      const bytes = await baseMovieImage.arrayBuffer()
      const buffer = Buffer.from(bytes)
      const stringImage = buffer.toString("base64")
      const type = baseMovieImage.type
      const finallImage = `data:${type};base64,${stringImage}`

      await movieModel.create({
        title: movieName,
        introductionText: textmovieIntroduction,
        introductionImage: finallImage,
        productionYear: movieProductionYear,
        artists: artistsId
      });
    }

    return NextResponse.json("فیلم با موفقیت ایجاد شد", {status: 201});
  } catch (error) {
    log("error ===>", error);
  }
} 


const GET = async () => {
  await connectToDb();
  try {
    const allMovie = await movieModel.find();
    return NextResponse.json(allMovie);
  } catch (error) {
    log("error ===>", error);
    return NextResponse.json({ message: "خطای سرور" }, { status: 500 });
  }
}

export { POST, GET }