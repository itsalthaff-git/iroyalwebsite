import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const ServiceSection = ({ service }) => {
  return (
    <div id={service.id} className="my-12 flex flex-col items-center py-4">
      <Image
        src={service.image}
        alt={service.title}
        width={160}
        height={160}
        className="h-32 w-32 rounded-full object-cover"
      />
      <h3 className="mt-2 font-primaryBold text-lg text-blue-dark">
        {service.title}
      </h3>
      <div className="mt-12 w-full">
        <ul className="gap-x- mx-auto grid w-[55%] grid-cols-1 gap-y-2 text-blue-hover sm:grid-cols-2 md:grid-cols-3">
          {service.treatments.map((detail, index) => (
            <li key={index} className="relative">
              <Link
                href={`/services/${detail?.slug}`}
                className="list-disc pl-3 before:absolute before:left-0 before:content-['•'] hover:text-blue-dark"
              >
                {detail?.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ServiceSection;
