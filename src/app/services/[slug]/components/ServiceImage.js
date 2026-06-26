import React from 'react';
import Image from 'next/image';

const ServiceImage = ({ src, width, height, bgColor, alignEnd }) => (
  <div
    className={`relative flex items-center justify-${alignEnd ? 'end' : 'start'}`}
  >
    <div
      className={`bottom-0 z-0 h-[75%] w-full ${bgColor} ${!alignEnd && 'absolute'}`}
    />
    <Image
      src={src}
      alt="service-image"
      className="relative z-10"
      width={width}
      height={height}
    />
  </div>
);

export default ServiceImage;
