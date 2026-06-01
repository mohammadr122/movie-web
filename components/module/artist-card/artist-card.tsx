"use client"
import styles from "./artist-card.module.css"
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type ArtistCardProps = {
  id: string;
  avatatr: string;
  artistName: string
};

const ArtistCard = ({id , avatatr, artistName}: ArtistCardProps) => {
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const route = useRouter()
  
  
  useEffect(() => {
    imageLoader()
  }, [])

  const changeRoute = () => {
    route.push(`/artists/${id}`)
  }
  
  const imageLoader = async () => {
    try {
      const img = new Image();
      ((img.src = avatatr), await img.decode());
      setIsLoading(false);
    } catch (error) {
      setIsLoading(true);
    }
  }

  return (
    <div className={styles.artistCard} onClick={changeRoute}>
      {isLoading ? (
        <div className={styles.animate}></div>
      ) : (
        <img src={avatatr} alt="image " className={styles.image} />
      )}
      <div className={styles.artistInfo}>
        <p>نام بازیگر : {artistName}</p>
      </div>
    </div>
  );
}

export default ArtistCard