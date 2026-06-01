import ArtistsDashboardTemplate from "../../../components/template/dashboard-artist-template/dashboard-artist-template"

const DashboardArtist = () => {
  fetch("https://newsapi.org", {cache: "no-store"})

  return <ArtistsDashboardTemplate />;
};

export default DashboardArtist