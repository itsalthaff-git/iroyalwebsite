'use client';
import React from 'react';
import Image from 'next/image';
import courseData from './data/courses.json';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { AUTOPLAY_COURSES_CAROUSEL } from '@/config';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import '../../app/globals.css';

function Carousel({ data }) {
  return (
    <Swiper
      slidesPerView={1}
      spaceBetween={10}
      modules={[Navigation, Autoplay]}
      autoplay={AUTOPLAY_COURSES_CAROUSEL}
      loop={true}
      speed={4000}
      className="h-full w-full"
      breakpoints={{
        767: {
          direction: 'vertical',
          slidesPerView: 2,
          spaceBetween: 30,
        },
        0: {
          direction: 'horizontal',
          slidesPerView: 1,
          spaceBetween: 10,
        },
      }}
    >
      {data.map((image, index) => (
        <SwiperSlide key={index} className="flex items-center justify-center">
          <div className="relative flex h-96 w-full flex-col justify-center overflow-hidden py-20">
            <Image
              loading="lazy"
              src={image.imageSrc}
              alt={image.courseName}
              layout="fill"
              objectFit="cover"
              className="absolute inset-0 rounded-lg"
            />
            <div className="relative  bg-blue-hover/60 p-2.5 text-white">
              {image.courseName}
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

const Courses = () => {
  return (
    <div className="mx-8 flex flex-col p-4 lg:flex-row">
      <div className="flex flex-grow flex-col px-5 text-base text-blue-dark">
        <h2 className="w-full text-5xl font-semibold tracking-[2px] max-md:max-w-full">
          Courses
        </h2>
        <section>
          <h2 className="mt-12 text-xl font-semibold max-md:mt-10 max-md:max-w-full">
            Medical and Non-Medical Courses at iRoyal Aesthetic
          </h2>
          <p className="mt-9 font-medium text-blue-hover max-md:max-w-full xs:text-justify">
            At iRoyal Aesthetic, we offer a comprehensive range of courses
            designed to cater to both medical professionals and individuals
            interested in non-medical aesthetics. Our courses are tailored to
            provide in-depth knowledge, hands-on experience, and industry
            insights, ensuring that participants gain the skills and confidence
            to excel in their careers.
          </p>
        </section>
        <section>
          <h2 className="mt-12 text-xl font-semibold max-md:mt-10 max-md:max-w-full">
            Why Choose iRoyal Aesthetic Courses?
          </h2>
          <p className="mt-9 font-medium text-blue-hover max-md:max-w-full xs:text-justify">
            1. Expert Instructors: Our courses are taught by industry experts
            with years of experience and a passion for teaching.
            <br />
            2. Hands-On Experience: Participants have the opportunity to
            practice techniques on live models, gaining valuable hands-on
            experience.
            <br />
            3. Comprehensive Curriculum: Our courses cover a wide range of
            topics, ensuring a holistic understanding of aesthetics and wellness
            practices.
            <br />
            4. Career Support: Graduates receive ongoing support and resources
            to help them succeed in their careers, including job placement
            assistance and networking opportunities.
          </p>
        </section>
        <section className="mt-14 text-blue-hover max-md:max-w-full xs:text-justify">
          <p>
            Unlock your potential in the aesthetics and wellness industry with
            iRoyal Aesthetic’s medical and non-medical courses. Whether you’re a
            healthcare professional looking to expand your skills or an
            individual passionate about beauty and well-being, our programs are
            designed to empower you with knowledge and expertise. Contact us
            today to learn more and enroll in our upcoming courses.
          </p>
        </section>
      </div>
      <section className="mt-10 flex h-[400px] w-full max-w-full flex-col justify-center text-center text-base font-semibold text-blue-light lg:ml-16 lg:mt-0 lg:h-[800px] lg:max-w-[406px]">
        <Carousel data={courseData} />
      </section>
    </div>
  );
};

export default Courses;
