"use client"
import styles from "./movies-template.module.css"
import MovieCard from "../../module/movie-card/movie-card"
import useSWR from "swr";
// console.log(useSWR);


const fetcher = async (url: string): Promise<any> => {
  const res = await fetch(url);
  const data = await res.json();
  return data;
}

const MoviesTemplate = () => {
  const { data, isLoading, error } = useSWR("/api/movies", fetcher);
  type movieType = {
    _id: string;
    title: string;
    introductionText: string;
    introductionImage: string;
    productionYear: number;
    artists: string[];
  };

  return (
    <div className={styles.MoviesContent}>
      {isLoading && <h1>در حال بارگذای</h1>}
      {error && <h1>خطا در گرفتن اطلاعات </h1>}
      {data?.map((movie: movieType) => (
        <MovieCard
          id={movie._id}
          image={movie.introductionImage}
          moviName={movie.title}
          productionYear={movie.productionYear}
          key={movie._id}
        />
      ))}
    </div>
  );
}

export default MoviesTemplate