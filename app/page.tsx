import HomeTemplate from "../components/template/home-template/home-page-template"

const Home = () => {
  fetch("https://newsapi.org", { next: { revalidate: 10 } });
  return <HomeTemplate />;
}

export default Home