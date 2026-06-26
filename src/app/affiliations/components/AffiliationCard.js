import Image from 'next/image';
import React from 'react';

const AffiliationCard = ({ imageUrl, title, description }) => {
  return (
    <div className="flex flex-col items-center rounded-3xl bg-gradient-to-b from-blue-light from-20% to-blue-white to-60% p-10 md:flex-row md:bg-gradient-to-r">
      <div className="mb-5 flex-shrink-0 md:mb-0">
        <Image src={imageUrl} alt={title} width={100} height={50} />
      </div>
      <div className="mb-5 h-0.5 w-full bg-blue-hover/30 md:hidden"></div>
      <div className="mx-5 flex flex-col border-blue-hover/30 md:border-l md:pl-5">
        <h3 className="font-primaryBold text-lg text-blue-dark">{title}</h3>
        <p className="mt-2 text-blue-hover">{description}</p>
      </div>
    </div>
  );
};

export default AffiliationCard;
