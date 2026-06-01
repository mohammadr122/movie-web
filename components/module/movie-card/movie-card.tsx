"use client"
import styles from "./movie-caard.module.css"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

type MovieCardProps = {
  id: string,
  image:string,
  moviName: string ,
  productionYear: number
}

const MovieCard = ({id , image , moviName , productionYear}: MovieCardProps) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter()

  console.log(moviName);
  

  useEffect(()=> {
    imageLoader()
  }, [])

  const changePageHandeler: () => void =() => {
    router.push(`/movies/${id}`)
  }

  const imageLoader = async () => {
    try {
      const img = new Image();
      img.src = image;
      await img.decode();
      setIsLoading(false);
    } catch (error) {
      setIsLoading(true);
    }
  } 

  return (
    <div className={styles.movieCard} onClick={changePageHandeler}>
      {isLoading ? (
        <div className={styles.animate}></div>
      ) : (
        <div className={styles.content}>
        <div className={styles.productionYear}>
          {productionYear}
        </div>
          <div className={styles.itroImage}>
            <img src={image} alt="movie image" className={styles.image}/>
          </div>
          <div className={styles.movieInfo}>
            <p>نام فیلم : {moviName}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieCard