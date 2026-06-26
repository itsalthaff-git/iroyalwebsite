import React, { useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { AUTOPLAY_SERVICE_PAGE_DOCTOR_CAROUSEL } from '@/config';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

const DoctorCard = ({ name, title, specialties, imageSrc, gradientClass }) => {
  return (
    <div
      className={`mx-4 flex flex-col items-center p-4 md:flex-row md:p-8 lg:items-center ${gradientClass}`}
    >
      <div className="mb-4 flex w-full justify-center md:w-1/3">
        <Image
          src={imageSrc}
          alt={name}
          width={500}
          height={300}
          className="h-auto w-64 object-cover"
        />
      </div>
      <div className="flex-1 p-2 md:w-2/3 lg:pl-8">
        <h2 className="font-primaryBold text-2xl text-blue-dark">{name}</h2>
        <p className="mt-2 text-lg font-semibold text-blue-hover">{title}</p>
        <ul className="mt-4 list-inside list-disc text-blue-hover">
          {specialties.map((specialty, index) => (
            <li key={index}>{specialty}</li>
          ))}
        </ul>
        <div className="my-5">
          <button className="btn-primary-sm">Book An Appointment</button>
        </div>
      </div>
    </div>
  );
};

const Doctors = ({ doctors }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-16">
      <h2 className="mb-12 px-12 text-center text-3xl font-bold uppercase text-blue-dark">
        Our Specialized Doctors
      </h2>
      <Swiper
        spaceBetween={10}
        slidesPerView={2}
        navigation={true}
        modules={[Navigation, Autoplay]}
        className="mySwiper"
        autoplay={AUTOPLAY_SERVICE_PAGE_DOCTOR_CAROUSEL}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        breakpoints={{
          380: {
            slidesPerView: 1,
          },
          480: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 2,
          },
        }}
      >
        {doctors?.map((doctor, index) => (
          <SwiperSlide key={index}>
            <DoctorCard
              key={index}
              name={doctor.name}
              title={doctor.title}
              specialties={doctor.specialties}
              imageSrc={doctor.imageSrc}
              gradientClass={
                (index + activeIndex) % 2 === 0
                  ? 'lg:bg-gradient-to-l xs:bg-gradient-to-t from-white via-white to-transparent'
                  : 'lg:bg-gradient-to-r xs:bg-gradient-to-t from-white via-white to-transparent'
              }
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Doctors;
