'use client';
import React, { useEffect } from 'react';
import Image from 'next/image';

const OurGallery = () => {
  useEffect(() => {
    const handleMouseOver = (event) => {
      const video = event.currentTarget.querySelector('video');
      if (video) {
        video.play();
      }
    };

    const handleMouseLeave = (event) => {
      const video = event.currentTarget.querySelector('video');
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    };

    const groups = document.querySelectorAll('.group');
    groups.forEach((group) => {
      group.addEventListener('mouseover', handleMouseOver);
      group.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      groups.forEach((group) => {
        group.removeEventListener('mouseover', handleMouseOver);
        group.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  const videoUrls = [
    'https://samplelib.com/lib/preview/mp4/sample-5s.mp4',
    'https://samplelib.com/lib/preview/mp4/sample-5s.mp4',
    'https://samplelib.com/lib/preview/mp4/sample-5s.mp4',
  ];

  return (
    <div className="relative mb-20 mt-20 flex h-auto w-full flex-col items-center bg-slate-200 py-10 lg:px-0">
      <div className="flex w-full max-w-screen-2xl flex-col px-10 md:flex-row md:items-start md:px-0">
        <div className="mb-10 flex flex-col items-start md:mb-0 md:w-1/2 md:pl-20 md:pr-3 lg:my-10">
          <div className="mb-5">
            <div className="text-xl font-normal tracking-wide text-slate-500">
              Explore
            </div>
            <div className="mt-2 text-4xl font-bold tracking-widest text-slate-700 sm:text-5xl">
              Our Gallery
            </div>
          </div>
          <div className="text-base font-normal tracking-wide text-slate-500">
            Come explore our gallery and experience firsthand the modernity of
            our facilities, the advanced medical technology we employ, and our
            dedicated staff in their element.
            <br />
            <br />
            Witness our unwavering dedication to excellence and the welcoming
            ambiance that defines our healthcare center. Step inside and
            discover the difference for yourself.
          </div>
        </div>
        <div className="w-full md:w-1/2 md:pl-5">
          <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-3 md:gap-3 lg:grid-cols-3">
            {videoUrls.map((url, index) => (
              <div
                key={index}
                className={`group relative flex h-[300px] w-full justify-center sm:h-[400px] md:h-[488px] `}
              >
                <video
                  className="absolute h-full w-full rounded-[23px] object-cover"
                  src={url}
                  muted
                  loop
                ></video>
                <div className="absolute inset-0 rounded-[23px] bg-black bg-opacity-20 transition duration-300 group-hover:bg-opacity-0"></div>
                <div className="absolute inset-0 flex items-center justify-center transition duration-300 group-hover:opacity-0">
                  <div className="flex h-[51px] w-[51px] items-center justify-center rounded-full bg-zinc-300 bg-opacity-70">
                    <Image
                      src="assets/icons/play-icon.svg"
                      alt="Play Icon"
                      width={100}
                      height={100}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurGallery;
