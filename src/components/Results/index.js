import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import { AUTOPLAY_RESULTS_CAROUSEL } from '@/config';
import 'swiper/css/pagination';
import 'swiper/css';

const Results = ({ images }) => {
  return (
    <section className="items-center px-10 py-4">
      <h2 className="mb-8 text-center text-3xl font-bold uppercase text-blue-dark">
        Wonderful Results
      </h2>
      <Swiper
        spaceBetween={10}
        slidesPerView={1}
        pagination={{ clickable: true }}
        modules={[Navigation, Autoplay, Pagination]}
        className="mySwiper"
        autoplay={AUTOPLAY_RESULTS_CAROUSEL}
        breakpoints={{
          380: {
            slidesPerView: 1,
          },
          480: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 3,
          },
        }}
      >
        {images?.map((image, index) => (
          <SwiperSlide key={index} className="flex items-center ">
            <Image
              src={image.src}
              alt="result-img"
              className="rounded-lg object-cover"
              width={450}
              height={300}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Results;
