import SingleMovieTemplate from "../../../components/template/single-movie-template/single-movie-template"

const MoviePage = async ({params}) =>{
  fetch("https://newsapi.org", {cache: "no-store"})
  const { id } = await params;
  return <SingleMovieTemplate id={id} />;
}


export default MoviePage