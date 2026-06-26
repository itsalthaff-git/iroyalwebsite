import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const ServiceTile = ({ service }) => {
  return (
    <div className="flex flex-col items-center space-y-2">
      <Link href={`#${service.id}`}>
        <div className="h-40 w-40 overflow-hidden rounded-full">
          <Image
            src={service.image}
            alt={service.title}
            width={40}
            height={40}
            className="h-40 w-40 rounded-full object-cover transition duration-500 hover:scale-110 hover:cursor-pointer"
          />
        </div>
      </Link>
      <Link
        href={`#${service.id}`}
        className="text-center font-primaryBold text-blue-dark"
      >
        {service.title}
      </Link>
    </div>
  );
};

export default ServiceTile;
