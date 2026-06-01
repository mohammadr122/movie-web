"use client"
import styles from "./movie-slider.module.css"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import MovieCard from "../movie-card/movie-card";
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

type MoviesSliderProops = {
  data: movieType[]
}

const MoviesSlider = ({data}:MoviesSliderProops) => {
  return (
    <Swiper
      className={styles.slider}
      modules={[Autoplay]}
      spaceBetween={5}
      autoplay={{ delay: 3000 }}
      pagination={{ clickable: true }}
      slidesPerView={2}
      loop={true}
      breakpoints={{
        400: {
          slidesPerView: 2,
        },
        568: {
          slidesPerView: 3,
        },
        768: {
          slidesPerView: 4,
        },
        992: {
          slidesPerView: 5,
        },
      }}
    >
      {data.map((movie) => (
        <SwiperSlide className={styles.sliderItem} key={movie._id}>
          <MovieCard
            id={movie._id}
            image={movie.introductionImage}
            moviName={movie.title}
            productionYear={movie.productionYear}
            key={movie._id}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default MoviesSlider