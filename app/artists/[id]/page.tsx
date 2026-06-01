import SingleArtistPage from "../../../components/template/single-artist-template/single-artist-template";

const SinglePage = async ({params}) => {
  const {id} = await params
  fetch("https://newsapi.org", {cache: "no-store"})

  return <SingleArtistPage id={id} />;
}

export default SinglePage