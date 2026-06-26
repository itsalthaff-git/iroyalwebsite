'use client';
import React from 'react';
import serviceData from '../data/service-carousel.json';
import SectionTitle from '@/components/SectionTitle';
import { AUTOPLAY_HOME_PAGE_SERVICE_CAROUSEL } from '@/config';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

const Service = () => {
  return (
    <div className="my-20">
      <SectionTitle
        heading="Popular Services"
        subheading="From Our Best Dermatologist"
      />
      <div className="relative">
        <Swiper
          navigation={true}
          modules={[Navigation, Autoplay]}
          className="mySwiper"
          autoplay={AUTOPLAY_HOME_PAGE_SERVICE_CAROUSEL}
        >
          {serviceData.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="relative h-[484px] w-full">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
                <div
                  className={`absolute top-0 ${item.textPosition === 'left' ? 'left-0 ml-8' : 'right-0 mr-8'} flex h-full w-1/2 items-center p-12 text-left`}
                  style={{ zIndex: 10 }}
                >
                  <div>
                    <h2 className="text-4xl font-bold text-blue-dark">
                      {item.title}
                    </h2>
                    <p className="mt-6 text-lg text-blue-hover">
                      {item.description}
                    </p>
                    <button className="btn-primary mt-4">
                      {item.buttonText}
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Service;
