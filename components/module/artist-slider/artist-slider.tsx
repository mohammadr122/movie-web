"use client"
import styles from "./artist-slider.module.css"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import ArtistSlideCard from "../artist-slide-card/artist-slide-card";

// تمام CSS ها
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/effect-fade';

type dataItemType = {
  _id: string,
  name: string,
  lifeStory:string,
  artisAvatar: string,
  __v: number
}

type ArtistSliderProips = {
  data: dataItemType[]
}

const ArtistSlider = ({data}:ArtistSliderProips) => {
  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 3000 }}
      //   slidesPerView={3}
      loop={true}
      className={styles.slide}
      breakpoints={{
        200: {
          slidesPerView: 2,
        },
        400: {
          slidesPerView: 4,
        },
        768: {
          slidesPerView: 6,
        },
        992: {
          slidesPerView: 8,
        },
      }}
    >
      {data?.map((item) => (
        <SwiperSlide className={styles.sliderItem}>
          <ArtistSlideCard
            key={item._id}
            imageUlr={item.artisAvatar}
            url={item._id}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default ArtistSlider