import MoviesDashboardTemplate from "../../../components/template/movies-dashboard/movies-dashboard"

const DashboardMovie = () => {
  fetch("https://newsapi.org", {cache: "no-store"})

  return <MoviesDashboardTemplate />;
};

export default DashboardMovie