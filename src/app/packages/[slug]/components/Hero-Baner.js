import React from 'react';

const HeroBanner = ({ packageData }) => {
  const { banner } = packageData;

  return (
    <div>
      <div
        className="relative h-96 bg-cover bg-center sm:h-64 md:h-80 lg:h-96"
        style={{
          backgroundImage: `url(${banner.imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 flex h-full flex-col items-center justify-center space-y-6 text-center text-white p-4 md:p-8">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-[.42rem] text-blue-white">
            {banner.title}
          </h2>
          <h5 className="text-xs md:text-sm lg:text-base font-normal text-blue-white max-w-full md:max-w-2xl lg:max-w-3xl px-2 md:px-4 lg:px-8">
            {banner.description}
          </h5>
          <h5 className="text-sm md:text-base lg:text-lg">
            Package Starts: {banner.price} AED
          </h5>
          <button className="rounded-full border border-transparent bg-white/90 px-6 py-2 md:px-8 md:py-2 font-bold text-blue-dark shadow-lg transition duration-300 hover:bg-gray-100">
            Get Package
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
