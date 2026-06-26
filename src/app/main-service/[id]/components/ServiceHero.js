import React from 'react';
import serviceData from '@/app/services/data/services.json';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';

const HeroBanner = ({ image, title, subTitle }) => {
  return (
    <div
      className="relative h-96 bg-cover bg-center"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <h5 className="mb-3 mt-24 text-sm font-normal tracking-[.6em] text-blue-white">
          {subTitle}
        </h5>
        <h2 className="mb-4 text-5xl font-bold tracking-[.42em] text-blue-white">
          {title}
        </h2>
        <button className="mt-4 rounded-full border border-transparent bg-white/90 px-8 py-2 font-bold text-blue-dark shadow-lg transition duration-300 hover:bg-gray-100">
          Book Now
        </button>
        <div className="mt-auto w-full">
          <div className="flex w-full justify-center bg-blue-dark/50 py-3 text-white">
            <Swiper
              spaceBetween={0}
              slidesPerView={7}
              modules={[Autoplay]}
              autoplay={true}
              loop={true}
              speed={4000}
              breakpoints={{
                375: {
                  slidesPerView: 1,
                },
                480: {
                  slidesPerView: 2,
                },
                640: {
                  slidesPerView: 5,
                },
                900: {
                  slidesPerView: 7,
                },
              }}
            >
              {serviceData.map((service) => (
                <SwiperSlide
                  key={service.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <a className="text-center text-sm font-medium transition duration-300 hover:text-gray-300">
                    {service.title}
                  </a>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
