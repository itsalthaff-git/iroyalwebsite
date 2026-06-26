'use client';
import React, { useEffect, useState } from 'react';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import testimonialsData from '@/data/testimonials.json';
import 'swiper/css/pagination';
import 'swiper/css';

const TestimonialsCarousel = () => {
  const [displayedTestimonials, setDisplayedTestimonials] = useState(testimonialsData);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 820) {
        const reorderedTestimonials = [
          testimonialsData[1],
          testimonialsData[0],
          ...testimonialsData.slice(2),
        ];
        setDisplayedTestimonials(reorderedTestimonials);
      } else {
        setDisplayedTestimonials(testimonialsData);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <span key={i} className={i < rating ? 'text-yellow-500' : 'text-black/40'}>
          ★
        </span>,
      );
    }
    return stars;
  };

  const getBlurClass = (index, activeIndex, totalSlides) => {
    const position = (index - activeIndex + totalSlides) % totalSlides;

    const isBlurred = position !== 1 && position !== 2 && position !== 3;
    return isBlurred ? 'lg:blur-sm' : 'blur-none';
  };

  return (
    <div className="relative w-full px-4">
      <Swiper
        spaceBetween={10}
        slidesPerView={2}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        className="mySwiper mt-12"
        loop={true}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        breakpoints={{
          1024: {
            slidesPerView: 5,
          },
          768: {
            slidesPerView: 3,
          },
          480: {
            slidesPerView: 1,
          },
        }}
      >
        {displayedTestimonials.map((testimonial, index) => (
          <SwiperSlide
            key={index}
            className={`relative ${getBlurClass(index, activeIndex, displayedTestimonials.length)}`}
          >
            <div className="flex flex-col items-start gap-2 border-l-2 border-gray-200 p-4">
              <div className="font-primaryBold text-sm tracking-wide text-blue-dark">
                {testimonial.name}
              </div>
              <div className="flex">{renderStars(testimonial.rating)}</div>
              <div className="text-sm font-normal tracking-wide text-slate-700/60">
                {testimonial.review}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestimonialsCarousel;
