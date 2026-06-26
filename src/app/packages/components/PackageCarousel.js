'use client';
import React from 'react';
import SectionTitle from '@/components/SectionTitle';
import PackageCard from '@/components/PackageCard';
import packagesData from '../data/packages.json';
import { AUTOPLAY_PACKAGES_CAROUSEL } from '@/config';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

const PackageCarousel = () => {
  return (
    <div className="container mx-auto py-10">
      <SectionTitle heading="Packages" />
      <Swiper
        spaceBetween={1}
        slidesPerView={4}
        navigation={true}
        pagination={{ clickable: true }}
        modules={[Navigation, Autoplay, Pagination]}
        className="mySwiper mt-12"
        autoplay={AUTOPLAY_PACKAGES_CAROUSEL}
        breakpoints={{
          380: {
            slidesPerView: 1,
          },
          658: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
          1290: {
            slidesPerView: 4,
          },
        }}
      >
        {packagesData.map((detail, index) => (
          <SwiperSlide key={index}>
            <div className="flex justify-center">
              <PackageCard
                title={detail.title}
                subtitle={detail.subtitle}
                imageUrl={detail.imageUrl}
                link={`/packages/${detail.slug}`}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default PackageCarousel;
