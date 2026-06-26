import Image from 'next/image';
import React from 'react';

const Outcome = ({ items, imageSrc }) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2">
      <div className="bg-blue-hover p-16 text-blue-white">
        <h2 className="mb-4 text-2xl font-bold">Outcome</h2>
        <ul className="list-inside list-disc space-y-2">
          {items?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="relative h-64 md:h-auto">
        <Image
          src={imageSrc}
          alt="Outcome Image"
          layout="fill"
          objectFit="cover"
          className="absolute inset-0"
        />
      </div>
    </section>
  );
};

export default Outcome;
