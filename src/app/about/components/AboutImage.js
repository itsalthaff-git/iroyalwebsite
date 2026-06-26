import React from 'react';
import Image from 'next/image';

const AboutImage = ({ src }) => {
  return (
    <Image
      src={src}
      alt="about-image"
      width={354}
      height={230}
      className="rounded-lg object-cover transition duration-500 hover:scale-105"
      priority
    />
  );
};

export default AboutImage;
