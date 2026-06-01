import ArtistTemplate from "../../components/template/artists-template/artist-template"

const ArtistPage = () => {
  fetch("https://newsapi.org", {next: {revalidate : 10}})

    return (
        <ArtistTemplate />
    )
}

export default ArtistPage