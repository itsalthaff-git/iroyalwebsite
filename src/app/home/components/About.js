'use client';
import React from 'react';
import Image from 'next/image';
import SectionTitle from '@/components/SectionTitle';
import aboutData from '../data/about.json';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import '../../globals.css';

function Carousel({ images, direction }) {
  return (
    <Swiper
      slidesPerView={5}
      spaceBetween={30}
      modules={[Navigation, Autoplay]}
      autoplay={{
        delay: 0,
        disableOnInteraction: false,
        reverseDirection: direction === 'right',
      }}
      loop={true}
      speed={4000}
      breakpoints={{
        380: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        480: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 4,
          spaceBetween: 30,
        },
        1024: {
          slidesPerView: 5,
          spaceBetween: 30,
        },
      }}
    >
      <div className="slider h-100px relative mx-auto overflow-hidden">
        <div className="slide-track flex gap-5">
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <div key={index} className="slide flex-shrink-0">
                <Image
                  src={image}
                  alt={`Slide ${index + 1}`}
                  className="h-full w-full rounded-2xl object-cover"
                  width={300}
                  height={200}
                />
              </div>
            </SwiperSlide>
          ))}
        </div>
      </div>
    </Swiper>
  );
}

function About() {
  const images = aboutData.aboutImages.map((item) => item.imageUrl);

  return (
    <div className="body mb-10 flex flex-col items-center justify-center overflow-hidden bg-gray py-12">
      <SectionTitle
        subheading="Welcome to Our Clinic"
        heading="iROYAL AESTHETIC"
      />
      <div className="flex w-full max-w-[963px] flex-col items-center overflow-hidden px-5 py-1.5 text-lg tracking-wider">
        <p className="my-4 self-stretch text-center font-light text-blue-dark/60 max-md:max-w-full">
          iRoyal Aesthetic Jumeiria, right in the heart of Dubai. We are a
          medical center with a vision to become an Aesthetic Abode to all in
          search of medical services for their cosmetology requirements. We
          facilitate a highly professional environment with a team of reputed
          and competent specialists in Dubai, to fulfill all your aesthetic
          needs.
        </p>
      </div>
      <div className="mt-4 flex w-full justify-center overflow-hidden">
        <Carousel images={images} direction="left" />
      </div>
      <div className="mt-6 flex w-full justify-center overflow-hidden">
        <Carousel images={images.reverse()} direction="right" />
      </div>
    </div>
  );
}

export default About;
