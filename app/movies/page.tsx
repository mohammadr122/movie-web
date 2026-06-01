import MoviesTemplate from "../../components/template/movies-template/movies-template"

const MoviesPage = () => {
  fetch("https://newsapi.org", {next: {revalidate: 10}})

  return <MoviesTemplate />;
};

export default MoviesPage