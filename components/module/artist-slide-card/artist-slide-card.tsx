"use client"
import styles from "./artist-slide-card.module.css"
import Link from "next/link"
import { useState,useEffect } from "react"

type ArtistSlideCardProps = {
  url: string;
  imageUlr: string;
};

const ArtistSlideCard = ({url, imageUlr}: ArtistSlideCardProps) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(()=> {
    imageLoader() 
  }, [])

  const imageLoader: () => Promise<void> = async () => {
    try {
      const image = new Image();
      image.src = imageUlr;
      await image.decode();
      setIsLoading(false);
    } catch (error) {
      setIsLoading(true);
    }
  }

  return (
    <div className={styles.artistSlideCard}>
      {isLoading ? (
        <div className={styles.loading}></div>
      ) : (
        <Link href={`/artists/${url}`} className={styles.link}>
          <img src={imageUlr} alt="artist iamge" className={styles.image} />
        </Link>
      )}
    </div>
  );
}

export default ArtistSlideCard