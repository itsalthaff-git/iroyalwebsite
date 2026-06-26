'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import SectionTitle from '@/components/SectionTitle';
import ComponentStack from '@/components/ComponentStack';
import treatmentsData from '../data/treatments.json';

const Treatments = () => {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  const getPointerUrl = (pointerType) => {
    return `assets/icons/pointer_${pointerType}.svg`;
  };

  return (
    <div className="relative mx-auto max-w-screen-xl px-4 py-20">
      <SectionTitle
        heading="Treatments & Services"
        subheading="Multi-Speciality Departments To Provide"
      />
      <ComponentStack className="relative mt-10 h-[460px] gap-[0.15rem]">
        {treatmentsData.map((treatment, index) => (
          <div
            key={index}
            className="group relative flex-1 overflow-hidden"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <Image
              src={treatment.imageSrc}
              alt={treatment.title}
              className="h-full w-full object-cover saturate-[.85] transition-all duration-1000 ease-in-out"
              width={100}
              height={100}
            />
            <div
              className="absolute left-0 top-0 flex h-full items-center justify-center bg-blue-dark bg-opacity-70 px-3 py-10 text-lg font-bold tracking-[.6em] text-white"
              style={{ writingMode: 'vertical-rl', textOrientation: 'upright' }}
            >
              <span className="uppercase">{treatment.title}</span>
            </div>
            {treatment.pointers.map((pointer, pointerIndex) => (
              <span
                key={pointerIndex}
                className={`absolute flex items-center font-semibold text-white ${
                  hoveredIndex === index ||
                  (index === 0 && hoveredIndex === null)
                    ? 'opacity-100'
                    : 'opacity-0'
                } transition duration-300 ease-in-out`}
                style={{
                  top: pointer.position.top,
                  left: pointer.position.left,
                }}
              >
                <img
                  src={getPointerUrl(pointer.pointerType)}
                  alt="pointer"
                  className="xs:h-auto xs:w-1/2 md:h-full md:w-full"
                />
                <Link
                  href={`services${pointer.link}`}
                  className="pl-2 xs:text-xs md:text-sm"
                >
                  {pointer.text}
                </Link>
              </span>
            ))}
          </div>
        ))}
      </ComponentStack>
    </div>
  );
};

export default Treatments;
