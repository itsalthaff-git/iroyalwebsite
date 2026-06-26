import React from 'react';
import Image from 'next/image';

const ServiceContent = ({ mainImage, description }) => {
  return (
    <div className="flex flex-col md:flex-row items-center">
      <Image src={`/${mainImage}`} width={100} height={100} alt="Service" className="w-full md:w-1/3 md:mr-8 mb-8 md:mb-0" />
      <div className="w-full md:w-2/3 text-blue-hover text-base md:pr-20 text-justify px-8 md:py-5">
        <p>{description}</p>
      </div>
    </div>
  );
};

export default ServiceContent;
