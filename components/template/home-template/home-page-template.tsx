"use client"
import styles from "./home-tmplate.module.css"
import NavBar from "../../module/nav-bar/nav-bar"
import Header from "../../module/header/header"
import LastMoveis from "../../module/last-movies-slide/last-movies-slide"
import ArtistSlider from "../../module/artist-slider/artist-slider"
import MoviesSlider from "../../module/movie-slider/movie-slider"
import { useRouter } from "next/navigation"
import useSWR from "swr"

const fetcher = async (url: string) => {
  const res = await fetch(url)
  const data = await res.json()
  return data 
}

const HomeTemplate = () => {
  const {
    data: artistData,
    error: artistError,
    isLoading: artistLoaing,
  } = useSWR("/api/artists", fetcher);
  const {
    data: moviesData,
    error: moviesError,
    isLoading: moviesLoaing,
  } = useSWR("/api/movies", fetcher);
  const route = useRouter();

  const navigationToMoviesPage: () => void = () => {
    route.replace("/movies");
  };

  const navigationToArtitsPage: () => void = () => {
    route.replace("/artists");
  };

  console.log(moviesData);
  

  if (moviesError || artistError) {
    return (
      <div className={styles.errorContainer}>
        <h1>خطا در بارگذارگذاری اطلاعات</h1>
      </div>
    );
  }


  return (
    <div className={styles.mainPage}>
      <div className={styles.headerContainer}>
        <Header />
      </div>
      {moviesLoaing || artistLoaing ? (
        <h1>در حال بارگذاری</h1>
      ) : (
        <>
          <div className={styles.lastMoveis}>
            <LastMoveis data={moviesData} />
          </div>
          <div className={styles.artistSlider}>
            <div className={styles.showMore}>
              <button
                className={styles.showMoreBtn}
                onClick={navigationToArtitsPage}
              >
                مشاهده بیشتر
              </button>
            </div>
            <div className={styles.slider}>
              <ArtistSlider data={artistData}/>
            </div>
          </div>
          <div className={styles.movies}>
            <div className={styles.moviesTop}>
              <p className={styles.title}>فیلم</p>
              <button
                className={styles.showMoreBtn}
                onClick={navigationToMoviesPage}
              >
                مشاهده بیشتر
              </button>
            </div>
            <div className={styles.moviesBottom}>
              <MoviesSlider data={moviesData} />
            </div>
          </div>
          <div className={styles.movies}>
            <div className={styles.moviesTop}>
              <p className={styles.title}>سریال</p>
              <button
                className={styles.showMoreBtn}
                onClick={navigationToMoviesPage}
              >
                مشاهده بیشتر
              </button>
            </div>
            <div className={styles.moviesBottom}>
              <MoviesSlider data={moviesData} />
            </div>
          </div>
          <div className={styles.movies}>
            <div className={styles.moviesTop}>
              <p className={styles.title}>ماجراجویی</p>
              <button
                className={styles.showMoreBtn}
                onClick={navigationToMoviesPage}
              >
                مشاهده بیشتر
              </button>
            </div>
            <div className={styles.moviesBottom}>
              <MoviesSlider data={moviesData} />
            </div>
          </div>
        </>
      )}

      <div className={styles.bottomNavBar}>
        <NavBar />
      </div>
    </div>
  );
}

export default HomeTemplate