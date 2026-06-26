import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Hero = () => {
  return (
    <div className="relative flex h-[760px] justify-center text-blue-white">
      <Image
        src="assets/images/hero-bg.png"
        alt="Hero Background"
        layout="fill"
        objectFit="cover"
        quality={100}
        className="-z-10"
      />
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="relative top-14 z-10 px-4 text-center">
        <h1 className="mt-12 font-primaryBold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
          We Enhance Your Health <br />
          Treatments
        </h1>
      </div>
      <div className="absolute bottom-24 z-10 text-center">
        <p className="text-xl uppercase">Call Us Today</p>
        <p className="text-xl">+97 14252 97 97</p>
        <p className="my-4 text-xl">or</p>

        <Link href="/booking">
          <button className="btn-primary">Book an Appointment</button>
        </Link>
      </div>
    </div>
  );
};

export default Hero;
