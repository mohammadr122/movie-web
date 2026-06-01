"use client"
import styles from "./last-movies-slide.module.css"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import Link from "next/link";

// تمام CSS ها
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/effect-fade';

type movieType = {
  _id: string,
  title: string,
  introductionText: string,
  introductionImage:string,
  productionYear: number,
  artists: string[]
}

type LastMoveisProops = {
  data: movieType[]
}

const LastMoveis = ({data}: LastMoveisProops) => {
  console.log(data);
  
  return (
    <Swiper
      className={styles.slider}
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 3000 }}
      pagination={{ clickable: true }}
      slidesPerView={1}
      loop={true}
    >
      
      {data?.map((movie: movieType) => (
        <>
          {console.log(movie)}
        <SwiperSlide className={styles.sliderItem} key={movie._id}>
        <Link href={`/movies/${movie._id}`}>
          <img
            src={movie.introductionImage}
            alt="image-itro"
            className={styles.image}
          />
        </Link>
      </SwiperSlide>
        </>
        
      ))}
    </Swiper>
  );
}

export default LastMoveis