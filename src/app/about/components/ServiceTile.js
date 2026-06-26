import React from 'react';
import Image from 'next/image';

const ServiceTile = ({ imageSrc, title }) => {
  return (
    <div className="relative flex flex-col items-center">
      <div className="h-[176px] w-[186px] overflow-hidden rounded-lg">
        <Image
          src={imageSrc}
          alt="Face treatment"
          height={0}
          width={0}
          className="h-full w-full object-cover transition duration-500 hover:scale-110"
          loading="lazy"
        />
      </div>

      <p className="absolute bottom-0 w-[186px] rounded-b-lg bg-blue-light bg-opacity-70 py-2 text-center font-bold text-blue-dark">
        {title}
      </p>
    </div>
  );
};

export default ServiceTile;
