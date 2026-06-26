'use client';
import React, { useState } from 'react';
import Image from 'next/image';

const TeamMemberCard = ({ imageSrc, name, position, experience, workArea }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      className={`group relative flex flex-col overflow-hidden rounded-[5px]`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative flex-shrink-0">
        <Image
          className="h-full w-full rounded-[19px] object-cover transition-transform duration-300"
          src={imageSrc}
          alt={name}
          width={306}
          height={250}
        />
        <div
          className={`absolute bottom-0 w-full rounded-bl-[18px] rounded-br-[18px] bg-opacity-60 p-2.5 text-center ${
            isHovered ? '' : 'bg-white'
          }`}
        >
          <span
            className={`block font-primaryBold text-sm tracking-wide text-blue-dark ${
              isHovered
                ? 'opacity-0'
                : 'opacity-100 transition-opacity duration-300'
            }`}
          >
            {name}
          </span>
          <span
            className={`block font-primary text-sm font-normal tracking-wide text-blue-dark ${
              isHovered
                ? 'opacity-0'
                : 'opacity-100 transition-opacity duration-300'
            }`}
          >
            {position}
          </span>
        </div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center rounded-[19px] bg-gradient-to-t from-blue-white/70 via-gray/70 to-gray-400/70 p-2.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="text-center font-primary text-base font-normal tracking-wide text-blue-dark">
          Experience: {experience}
          <br />
          Work Area: {workArea}
        </div>
      </div>
    </section>
  );
};

export default TeamMemberCard;
