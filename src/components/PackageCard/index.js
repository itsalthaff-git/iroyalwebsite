import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const PackageCard = ({ title, subtitle, imageUrl, link }) => {
  return (
    <Link href={`${link}`}>
      <div className="relative w-60 cursor-pointer overflow-hidden rounded-lg bg-white">
        {subtitle && (
          <div className="absolute top-0 w-full bg-white/50 py-2 text-center text-sm font-semibold uppercase text-blue-dark">
            {subtitle}
          </div>
        )}
        <Image
          src={imageUrl}
          alt={title}
          width={200}
          height={100}
          className="h-80 w-full object-cover"
        />
        {title && (
          <div className="absolute bottom-0 w-full bg-white/50 py-2 text-center font-primaryBold text-lg uppercase text-blue-dark">
            {title}
          </div>
        )}
      </div>
    </Link>
  );
};

export default PackageCard;
