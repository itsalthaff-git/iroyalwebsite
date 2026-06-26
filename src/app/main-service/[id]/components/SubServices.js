import React from 'react';
import PackageCard from '@/components/PackageCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

const SubServices = ({ treatments }) => (
  <div className="container mx-auto px-5 py-10">
    <Swiper
      spaceBetween={0}
      slidesPerView={4}
      navigation={true}
      pagination={{ clickable: true }}
      modules={[Navigation, Autoplay, Pagination]}
      className="mySwiper my-10"
      autoplay={true}
      breakpoints={{
        380: {
          slidesPerView: 1,
        },
        658: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 4,
        },
        1600: {
          slidesPerView: 5,
        },
      }}
    >
      {treatments?.map((treatment, index) => (
        <SwiperSlide key={index}>
          <div className="flex justify-center">
            <PackageCard
              title={treatment.name}
              imageUrl={`/${treatment.image}`}
              link={`/services/${treatment.slug}`}
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
);

export default SubServices;
