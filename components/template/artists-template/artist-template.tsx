"use client"
import styles from "./artists-template.module.css"
import ArtistCard from "../../module/artist-card/artist-card"
import useSWR from "swr"

const fetcher = async (url: string): Promise<any> => {
  const res = await fetch(url);
  const data = await res.json();
  return data;
}

const ArtistTemplate = () => {
  type artistType = {
    _id: string,
    name: string,
    lifeStory: string,
    artisAvatar: string
  }   

  const { data, isLoading, error } = useSWR("/api/artists", fetcher);

  console.log(data);
  

  return (
    <div className={styles.moviesCard}>
      {isLoading && <h1>در حال بارگذای</h1>}
      {error && <h1>خطا در گرفتن اطلاعات </h1>}
      {data?.map((artist: artistType) => (
        <ArtistCard
          artistName={artist.name}
          avatatr={artist.artisAvatar}
          id={artist._id}
          key={artist._id}
        />
      ))}
    </div>
  );
}

export default ArtistTemplate