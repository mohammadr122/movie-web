"use client"
import styles from "./single-artist-template.module.css"
import MovieCard from "../../module/movie-card/movie-card"
import useSWR from "swr";

const fetcher = async (url: string) => {
  const res = await fetch(url)
  const data = await res.json()
  return data
}

type SingleArtistPageProp = {
  id:string
}

const SingleArtistPage = ({id}: SingleArtistPageProp) => {
  const { data, error, isLoading } = useSWR(`/api/artists/${id}`, fetcher);

  console.log(data);
  

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <h1>خطا در گرفتن اطلاعات</h1>
      </div>
    );
  }
  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <h1>در حال بارکذاری اطلاعات...</h1>
      </div>
    );
  }

  return (
    <div className={styles.singleArtistPage}>
      <div className={styles.sideBar}>
        <div className={styles.sideBarArtistAvatar}>
          <img src={data[0]?.artisAvatar} className={styles.image} />
        </div>
        <p className={styles.artistName}>{data[0]?.name}</p>

        <div className={styles.sideBarArtistDescription}>{data[0]?.lifeStory}</div>
      </div>
      <div className={styles.content}>
        <div className={styles.artistInfo}>
          <div className={styles.artistAvatar}>
            <div className={styles.avatar}>
              <img src={data[0]?.artisAvatar} className={styles.image} />
            </div>
          </div>
          <p className={styles.artistName}>{data[0]?.name}</p>
          <div className={styles.artistDescription}>{data[0]?.lifeStory}</div>
        </div>
        <div className={styles.artistmovies}>
          {data[0]?.movies?.length === 0 ? (
            <h2>فیلمی وجود ندارد</h2>
          ) : (
            data[0]?.movies?.map((movie: any) => (
              <MovieCard
                key={movie._id}
                id={movie._id}
                image={movie.introductionImage}
                moviName={movie.title}
                productionYear={movie.productionYear}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default SingleArtistPage